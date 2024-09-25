from flask import Flask, request, jsonify, send_from_directory, Blueprint
from werkzeug.utils import secure_filename
from pymongo import MongoClient
from bson.objectid import ObjectId
from flask_cors import CORS
from dotenv import load_dotenv
import os

rotasPetCrontoller = Blueprint('petController', __name__)

# CORS(app, resources={r"/*": {"origins":"http://localhost:5173"}}) #TODO create env variable
# app.config['UPLOAD_FOLDER'] = 'uploads'

# Conectando ao MongoDB
URL = os.getenv('URL')
client = MongoClient(URL)
# Selecionar o banco de dados 'AdoteUmPET'
db = client['PETs']

# Selecionar a coleção 'PETS'
collection = db['Pets']

# Função para formatar documentos MongoDB para JSON
def mongoToJson(document):
    document['_id'] = str(document['_id'])  # Converte ObjectId para string
    return document

# CREATE
@rotasPetCrontoller.route('/create', methods=['POST'])
def createDocument():
    data = request.json
    print(data)
    result = collection.insert_one(data)
    print(result)
    return jsonify({'_id': str(result.inserted_id)}), 201

# READ
@rotasPetCrontoller.route('/read/<id>', methods=['GET'])
def readDocument(id):
    document = collection.find_one({'_id': ObjectId(id)})
    nome = document['nome']
    print(nome)
    if document:
        return jsonify(mongoToJson(document))
    else:
        return jsonify({'error': 'Document not found'}), 404

# READ
@rotasPetCrontoller.route('/', methods=['GET'])
def findAll():
    print('test')
    documents = list(collection.find({}))
    for doc in documents:
        doc['_id'] = str(doc['_id'])
    
    if documents:
        return jsonify(documents)
    else:
        return jsonify({'error': 'Document not found'}), 404

@rotasPetCrontoller.route('/uploads/<filename>')
def download_images(filename):
    return  send_from_directory(app.config['UPLOAD_FOLDER'], filename)

# SEARCH
@rotasPetCrontoller.route('/search', methods=['GET'])
def searchDocuments():
    # Extrair parâmetros de consulta da URL
    id = request.args.get('id')
    local = request.args.get('local')
    especie = request.args.get('especie')
    sexo = request.args.get('sexo')
    porte = request.args.get('porte')
    page = int(request.args.get('page', 1))  # Página atual, padrão 1
    per_page = int(request.args.get('per_page', 10))  # Resultados por página, padrão 10
    tags = request.args.getlist('tags')
    

    # Construir a consulta MongoDB com base nos parâmetros se eles existirem
    query = {k: v for k, v in {
    'especie': especie,
    'sexo': sexo,
    'id': id,
    'local': local,
    'porte': porte
    }.items() if v}

    if tags:
        query['tags'] = {'$all': tags}


    # Obter o total de documentos para calcular a paginação
    total_documents = collection.count_documents(query)

    # Calcular o número de documentos a serem pulados
    skip = (page - 1) * per_page

    # Consultar documentos com filtros e paginação
    documents = collection.find(query).skip(skip).limit(per_page)

    # Converter documentos para JSON
    documents_list = [mongoToJson(doc) for doc in documents]

    # Responder com os documentos e informações de paginação
    return jsonify({
        'total_documents': total_documents,
        'page': page,
        'per_page': per_page,
        'documents': documents_list
    })

# UPDATE
@rotasPetCrontoller.route('/update/<id>', methods=['PUT'])
def updateDocument(id):
    data = request.json
    result = collection.update_one({'_id': ObjectId(id)}, {'$set': data})
    if result.matched_count:
        return jsonify({'message': 'Document updated successfully'})
    else:
        return jsonify({'error': 'Document not found'}), 404

# DELETE
@rotasPetCrontoller.route('/delete/<id>', methods=['DELETE'])
def deleteDocument(id):
    result = collection.delete_one({'_id': ObjectId(id)})
    if result.deleted_count:
        return jsonify({'message': 'Document deleted successfully'})
    else:
        return jsonify({'error': 'Document not found'}), 404

if __name__ == '__main__':
    app.run(debug=True, port=3000)
