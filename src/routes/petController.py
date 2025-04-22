from flask import Flask, request, jsonify, send_from_directory, Blueprint
from werkzeug.utils import secure_filename
from pymongo import MongoClient
from bson.objectid import ObjectId
from routes.login import token_required
from functools import wraps
import unicodedata
from datetime import datetime


import os

rotasPetController = Blueprint('petController', __name__)


# Conectando ao MongoDB
URL = os.getenv('URL')
client = MongoClient(URL)
# Selecionar o banco de dados 'AdoteUmPET'
db = client['PETs']

# Selecionar a coleção 'PETS'
collection = db['Pets']

# Função para remover acentos
def remove_acentos(texto):
    nfkd = unicodedata.normalize('NFKD', texto)
    return ''.join([c for c in nfkd if not unicodedata.combining(c)])

# Função para formatar documentos MongoDB para JSON
def mongoToJson(document):
    document['_id'] = str(document['_id'])  # Converte ObjectId para string
    return document

# CREATE
@rotasPetController.route('/create', methods=['POST'])
@token_required
def createDocument(user_id):
    data = request.json
    if 'nome' not in data or 'especie' not in data or 'sexo' not in data or 'porte' not in data or 'local' not in data:
        return jsonify({'error': 'Alguns campos estão faltando'}), 400
    if data['nome'] == '' or data['especie'] == '' or data['sexo'] == '' or data['porte'] == '' or data['local'] == '':
        return jsonify({'error': 'Preencha todos os campos obrigatórios (nome, espécie, sexo, porte e local)'}), 400
    
    campos = ['especie', 'sexo', 'porte']
    for campo in campos:
        if campo in data:
            data[campo] = data[campo].lower()

    data['ONG'] = user_id
    result = collection.insert_one(data)
    return jsonify({'_id': str(result.inserted_id)}), 201

# READ
@rotasPetController.route('/read/<id>', methods=['GET'])
def readDocument(id):
    document = collection.find_one({'_id': ObjectId(id)})
    if document:
        return jsonify(mongoToJson(document))
    else:
        return jsonify({'error': 'Document not found'}), 404

# READ
@rotasPetController.route('/', methods=['GET'])
def findAll():
    documents = list(collection.find({}))
    for doc in documents:
        doc['_id'] = str(doc['_id'])
    
    if documents:
        return jsonify(documents)
    else:
        return jsonify({'error': 'Document not found'}), 404

# REDUCED READ
@rotasPetController.route('/reducedFindAll', methods=['GET'])
def reducedFindAll():
    documents = list(collection.find({}))
    for doc in documents:
        doc['_id'] = str(doc['_id'])
    


    if documents:
        documents_list = list(
        map(lambda doc: {
            '_id': str(doc.get('_id')),
            'ONG': doc.get('ONG'),
            'nome': doc.get('nome'),
            'sexo': doc.get('sexo'),
            'porte': doc.get('porte'),
            'fotos': [doc['fotos'][0]] if 'fotos' in doc and doc['fotos'] else None
        }, documents)
        )
        return jsonify(documents_list)
    else:
        return jsonify({'error': 'Document not found'}), 404


# SEARCH
@rotasPetController.route('/search', methods=['GET'])
def searchDocuments():
    # Extrair parâmetros de consulta da URL
    id = request.args.get('id')
    local = request.args.get('local')
    especie = request.args.get('especie')
    sexo = request.args.get('sexo')
    porte = request.args.get('porte')
    nome = request.args.get('nome')
    page = int(request.args.get('page', 1))
    per_page = 20
    tags = request.args.getlist('tags')
    

    query = {k: v for k, v in {
    'especie': especie,
    'sexo': sexo,
    'id': id,
    'local': local,
    'porte': porte
    }.items() if v}

    if nome:
        # 'i' torna a busca case-insensitive
        query['nome'] = {'$regex': nome, '$options': 'i'} 

    if tags:
        query['tags'] = {'$all': tags}


    # Obter o total de documentos para calcular a paginação
    total_documents = collection.count_documents(query)

    # Calcular o número de documentos a serem pulados
    skip = (page - 1) * per_page

    # Consultar documentos com filtros e paginação
    documents = collection.find(query).skip(skip).limit(per_page).sort('_id',-1)

    # Converter documentos para JSON
    documents_list = list(
    map(lambda doc: {
        '_id': str(doc.get('_id')),
        'ONG': doc.get('ONG'),
        'nome': doc.get('nome'),
        'sexo': doc.get('sexo'),
        'porte': doc.get('porte'),
        'dataAdocao': doc.get('dataAdocao'),
        'fotos': [doc['fotos'][0] if 'fotos' in doc and doc['fotos'] else None]
    }, documents)
    )

    # Responder com os documentos e informações de paginação
    return jsonify({
        'total_documents': total_documents,
        'page': page,
        'per_page': per_page,
        'documents': documents_list
    })


# SEARCH
@rotasPetController.route('/reducedSearch', methods=['GET'])
def reducedSearchDocuments():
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
    # documents_list = [mongoToJson(doc) for doc in documents]
    documents_list = list(
    map(lambda doc: {
        '_id': str(doc.get('_id')),
        'ONG': doc.get('ONG'),
        'nome': doc.get('nome'),
        'sexo': doc.get('sexo'),
        'porte': doc.get('porte'),
        'fotos': [doc['fotos'][0] if 'fotos' in doc and doc['fotos'] else None]
    }, documents)
    )

    # Responder com os documentos e informações de paginação
    return jsonify({
        'total_documents': total_documents,
        'page': page,
        'per_page': per_page,
        'documents': documents_list
    })

# UPDATE
@rotasPetController.route('/update/<id>', methods=['PUT'])
@token_required
def updateDocument(user_id, id):
    data = request.json
    data['ONG'] = user_id

    document = collection.find_one({'_id': ObjectId(id)})

    if not document:
        return jsonify({'error': 'Document not found'}), 404

    if user_id != document.get('ONG'):
        return jsonify({'error': 'não permitido'}), 403
    
    if data.get('jaAdotado'):  

        if not document.get('dataAdocao'):
            data['dataAdocao'] = datetime.now().strftime('%Y-%m-%d')
    else:
        data['dataAdocao'] = None

    del data['jaAdotado']

    print({k: v for k, v in data.items() if k != 'fotos'})



    result = collection.update_one({'_id': ObjectId(id)}, {'$set': data})
    
    if result.matched_count:
        return jsonify({'message': 'Document updated successfully'})
    else:
        return jsonify({'error': 'Document not found'}), 404

# DELETE
@rotasPetController.route('/delete/<id>', methods=['DELETE'])
@token_required
def deleteDocument(user_id, id):
    document = collection.find_one({'_id': ObjectId(id)})

    if not document:
        return jsonify({'error': 'Document not found'}), 404

    if user_id != document.get('ONG'):
        return jsonify({'error': 'não permitido'}), 403
    
    result = collection.delete_one({'_id': ObjectId(id)})
    if result.deleted_count:
        return jsonify({'message': 'Document deleted successfully'})
    else:
        return jsonify({'error': 'Document not found'}), 404


@rotasPetController.route('/petsONG/<string:ong_id>', methods=['GET'])
def petsONG(ong_id):
    page = int(request.args.get('page', 1))
    per_page = 19

    skip = (page - 1) * per_page

    query = {'ONG': ong_id}
    total_documents = collection.count_documents(query)

    documents = collection.find(query).skip(skip).limit(per_page)
    documents_list = list(
    map(lambda doc: {
        '_id': str(doc.get('_id')),
        'ONG': doc.get('ONG'),
        'nome': doc.get('nome'),
        'sexo': doc.get('sexo'),
        'porte': doc.get('porte'),
        'dataAdocao': doc.get('dataAdocao'),
        'fotos': [doc['fotos'][0] if 'fotos' in doc and doc['fotos'] else None]
    }, documents)
    )
    
    if documents_list:
        return jsonify({
        'total_documents': total_documents,
        'page': page,
        'per_page': per_page,
        'documents': documents_list
        })
    else:
        return jsonify({'error': 'Documents not found'}), 404


@rotasPetController.route('/getOngInfo/<string:ong_id>', methods=['GET'])
def ongName(ong_id):
    document = db['ONGs'].find_one({'_id': ObjectId(ong_id)})
    if document:
        return jsonify({
            'name': document.get('ong_name'),
            'email': (document.get('email') or 'Não informado'),
            'instagram': (document.get('instagram') or 'Não informado'),
            'phone': (document.get('phone') or 'Não informado')
        })
    else:
        return jsonify({'error': 'ONG não encontrada'}), 404
    
@rotasPetController.route('/getAllOngs', methods=['GET'])
def getAllOngs():
    page = int(request.args.get('page', 1))
    per_page = int(request.args.get('per_page', 3))

    # Obter o total de documentos para calcular a paginação
    total_documents = db['ONGs'].count_documents({})

    # Calcular o número de documentos a serem pulados
    skip = (page - 1) * per_page

    documents = db['ONGs'].find({}).skip(skip).limit(per_page)

    documents_list = list(
        map(lambda doc: {
            'name': doc.get('ong_name'),
            'email': (doc.get('email') or 'Não informado'),
            'instagram': (doc.get('instagram') or 'Não informado'),
            'phone': (doc.get('phone') or 'Não informado'),
            'address': (doc.get('address') or 'Não informado'),
        }, documents)
    )

    return jsonify({
        'total_documents': total_documents,
        'page': page,
        'per_page': per_page,
        'documents': documents_list
    })