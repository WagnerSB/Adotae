from flask import Flask, request, jsonify, send_from_directory, Blueprint
from pymongo import MongoClient
from bson.objectid import ObjectId
from routes.login import token_required
import datetime
from io import BytesIO
from PIL import Image
import base64
import cloudinary
import cloudinary.uploader
import cloudinary.api

import os

rotasBlogController = Blueprint('blogController', __name__)


# Configurar credenciais do Cloudinary
cloudinary.config(
  cloud_name = os.getenv('CLOUDINARY_NAME'),
  api_key = os.getenv('CLOUDINARY_API_KEY'),
  api_secret = os.getenv('CLOUDINARY_API_SECRET')
)


# Conectando ao MongoDB
URL = os.getenv('URL')
client = MongoClient(URL)
# Selecionar o banco de dados
db = client['PETs']

# Selecionar a coleção 'blog'
collection = db['blog']

# Função para formatar documentos MongoDB para JSON
def mongoToJson(document):
    document['_id'] = str(document['_id'])  # Converte ObjectId para string
    return document

# CREATE
@rotasBlogController.route('/createBlog', methods=['POST'])
@token_required
def createDocument(user_id):
    created_at = datetime.datetime.now()
    data = request.json
    data['ong'] = user_id
    data['createdAt'] = created_at
    data['updatedAt'] = created_at

    if 'photo' in data and data['photo']:
        try:
            foto_data = data['photo'].split(',')[1]
            foto_binaria = base64.b64decode(foto_data)
            image = Image.open(BytesIO(foto_binaria))

            formato = image.format.lower()
            temp_dir = '/tmp'

            # Verifique se o diretório existe
            if not os.path.exists(temp_dir):
                # Se não existir, crie o diretório
                os.makedirs(temp_dir)

            # Caminho completo do arquivo temporário
            temp_file_path = os.path.join(temp_dir, f'temp_image.{formato}')
            image.save(temp_file_path)

            upload_result = cloudinary.uploader.upload(temp_file_path)

            foto_url = upload_result['secure_url']

            # Excluir o arquivo temporário depois de fazer o upload
            os.remove(temp_file_path)
            data['photo'] = foto_url

        except Exception as e:
            print(f"Erro ao processar a imagem: {e}")
            return jsonify({'error': 'Erro ao processar a imagem'}), 500
    

    result = collection.insert_one(data)
    return jsonify({'_id': str(result.inserted_id)}), 201

# READ
@rotasBlogController.route('/readBlog/<id>', methods=['GET'])
def readDocument(id):
    document = collection.find_one({'_id': ObjectId(id)})
    index = document['content']
    if document:
        return jsonify(mongoToJson(document))
    else:
        return jsonify({'error': 'Document not found'}), 404


# SEARCH
@rotasBlogController.route('/searchBlog', methods=['GET'])
def searchDocuments():
    # Extrair parâmetros de consulta da URL
    page = int(request.args.get('page', 1))  # Página atual, padrão 1
    per_page = int(request.args.get('per_page', 10))  # Resultados por página, padrão 10
    ong = request.args.get('ong')

    query = {}
    if ong:
        query['ong'] = ong

    # Obter o total de documentos para calcular a paginação
    total_documents = collection.count_documents(query)

    # Calcular o número de documentos a serem pulados
    skip = (page - 1) * per_page

    # Consultar documentos com filtros e paginação
    documents = collection.find(query).skip(skip).limit(per_page).sort('_id', -1)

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
@rotasBlogController.route('/updateBlog/<id>', methods=['PUT'])
@token_required
def updateDocument(user_id, id):
    data = request.json
    data['ong'] = user_id
    updated_at = datetime.datetime.now()
    data['updatedAt'] = updated_at

    # Busca o documento pelo ID
    document = collection.find_one({'_id': ObjectId(id)})

    # Verifica se o documento existe
    if not document:
        return jsonify({'error': 'Document not found'}), 404

    # Verifica se o user_id corresponde ao autor do documento
    if user_id != document.get('ong'):
        return jsonify({'error': 'Não permitido. Você não é o autor deste blog post.'}), 403

    if data['photo'] and not data['photo'].startswith("http"):
        try:
            foto_data = data['photo'].split(',')[1]
            foto_binaria = base64.b64decode(foto_data)
            image = Image.open(BytesIO(foto_binaria))
            formato = image.format.lower()
            temp_dir = '/tmp'

            # Verifique se o diretório existe
            if not os.path.exists(temp_dir):
                # Se não existir, crie o diretório
                os.makedirs(temp_dir)

            # Caminho completo do arquivo temporário
            temp_file_path = os.path.join(temp_dir, f'temp_image.{formato}')
            image.save(temp_file_path)

            upload_result = cloudinary.uploader.upload(temp_file_path)

            foto_url = upload_result['secure_url']

            # Excluir o arquivo temporário depois de fazer o upload
            os.remove(temp_file_path)
            data['photo'] = foto_url

        except Exception as e:
            print(f"Erro ao processar a imagem: {e}")
            return jsonify({'error': 'Erro ao processar a imagem'}), 500  

    # Faz o update caso o user_id seja o mesmo
    result = collection.update_one({'_id': ObjectId(id)}, {'$set': data})
    if result.matched_count:
        return jsonify({'message': 'Document updated successfully'})
    else:
        return jsonify({'error': 'Update failed'}), 400


# DELETE
@rotasBlogController.route('/deleteBlog/<id>', methods=['DELETE'])
@token_required
def deleteDocument(user_id, id):
    # Busca o documento pelo ID
    document = collection.find_one({'_id': ObjectId(id)})

    # Verifica se o documento existe
    if not document:
        return jsonify({'error': 'Document not found'}), 404

    # Verifica se o user_id corresponde ao autor do documento
    if user_id != document.get('ong'):
        return jsonify({'error': 'Não permitido. Você não é o autor deste blog post.'}), 403

    print(document)

    if document["photo"] and document["photo"].startswith("http"):
        try:
            public_id = document['photo'].split('/')[7].split('.')[0]
            print(public_id)
            cloudinary.uploader.destroy(public_id)
        except Exception as e:
            print(f"Erro ao deletar a imagem: {e}")
            return jsonify({'error': 'Erro ao deletar a imagem'}), 500

    # Deleta o documento caso o user_id seja o mesmo
    result = collection.delete_one({'_id': ObjectId(id)})
    if result.deleted_count:
        return jsonify({'message': 'Document deleted successfully'})
    else:
        return jsonify({'error': 'Delete failed'}), 400
