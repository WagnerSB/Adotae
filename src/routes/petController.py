from flask import Flask, request, jsonify, send_from_directory, Blueprint
from werkzeug.utils import secure_filename
from pymongo import MongoClient
from bson.objectid import ObjectId
from routes.login import token_required
from functools import wraps
import unicodedata
from datetime import datetime, timedelta
from io import BytesIO
from PIL import Image

import base64
import cloudinary
import cloudinary.uploader
import cloudinary.api

import os

rotasPetController = Blueprint('petController', __name__)
MAX_PETS = 10
MAX_FILE_SIZE_MB = 5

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

# Selecionar a coleção 'PETS'
collection = db['Pets']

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

    # Verifica se o campo de fotos está presente
    if 'fotos' in data:

        if (len(data['fotos'])>MAX_PETS):
            return jsonify({'error': f'Quantidade máxima de fotos excedida, por favor, coloque no máximo {MAX_PETS} fotos'}), 400

        foto_urls = []

        for foto_base64 in data['fotos']:
            try:
                foto_data = foto_base64.split(',')[1]  # Remove a parte 'data:image/jpeg;base64,'

                foto_binaria = base64.b64decode(foto_data)
                
                # Validação de tamanho da imagem
                if len(foto_binaria) > MAX_FILE_SIZE_MB * 1024 * 1024:
                    return jsonify({'error': f'O tamanho da foto excede o limite de {MAX_FILE_SIZE_MB} MB'}), 400

                image = Image.open(BytesIO(foto_binaria))
                formato = image.format.lower()
                temp_dir = '/tmp'

                # Verifique se o diretório existe
                if not os.path.exists(temp_dir):
                    # Se não existir, crie o diretório
                    os.makedirs(temp_dir)


                # Caminho completo do arquivo temporário
                temp_file_path = os.path.join(temp_dir, f"temp_image.{formato}")
                image.save(temp_file_path)

                upload_result = cloudinary.uploader.upload(temp_file_path)

                foto_urls.append(upload_result['secure_url'])

                # Excluir o arquivo temporário depois de fazer o upload
                os.remove(temp_file_path)

            except Exception as e:
                print(f"Erro ao processar a imagem: {e}")
                return jsonify({'error': 'Erro ao processar a imagem, por favor verifique que é um arquivo de imagem válido (png, jpg, etc)'}), 500

        # Adicionar as URLs das imagens ao objeto de dados
        data['fotos'] = foto_urls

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

    # Verifica se o campo de fotos foi enviado na atualização
    if 'fotos' in data:

        if (len(data['fotos'])>MAX_PETS):
            return jsonify({'error': f'Quantidade máxima de fotos excedida, por favor, coloque no máximo {MAX_PETS} fotos'}), 400
        
        foto_urls = []

        # Processa todas as fotos base64 enviadas
        for foto_base64 in data['fotos']:
            try:
                if foto_base64.startswith('https'):
                    foto_urls.append(foto_base64)
                    continue
                # Remove a parte "data:image/jpeg;base64," da string Base64
                foto_data = foto_base64.split(',')[1]
                
                # Decodifica a imagem Base64
                foto_binaria = base64.b64decode(foto_data)

                # Validação de tamanho da imagem
                if len(foto_binaria) > MAX_FILE_SIZE_MB * 1024 * 1024:
                    return jsonify({'error': f'O tamanho da foto excede o limite de {MAX_FILE_SIZE_MB} MB'}), 400

                image = Image.open(BytesIO(foto_binaria))
                formato = image.format.lower()

                # Garante que o diretório temporário existe
                temp_dir = '/tmp'
                if not os.path.exists(temp_dir):
                    os.makedirs(temp_dir)

                # Caminho temporário para salvar a imagem
                temp_file_path = os.path.join(temp_dir, f"temp_image.{formato}")
                image.save(temp_file_path)

                # Faz o upload para o Cloudinary
                upload_result = cloudinary.uploader.upload(temp_file_path)

                # Adiciona a URL da imagem ao array de URLs
                foto_urls.append(upload_result['secure_url'])

                # Exclui o arquivo temporário
                os.remove(temp_file_path)

            except Exception as e:
                print(f"Erro ao processar a imagem: {e}")
                return jsonify({'error': 'Erro ao processar a imagem, por favor verifique que é um arquivo de imagem válido (png, jpg, etc)'}), 500

        # Atualiza o campo fotos com as novas URLs
        data['fotos'] = foto_urls

    if 'fotosParaDeletar' in data:
        for foto_url in data['fotosParaDeletar']:
            try:
                # Extrai o public_id da URL
                public_id = foto_url.split('/')[7].split('.')[0]
                # Exclui a imagem do Cloudinary
                cloudinary.uploader.destroy(public_id)

            except Exception as e:
                print(f"Erro ao deletar a imagem: {e}")
                return jsonify({'error': 'Erro ao deletar a imagem'}), 500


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
    
    if document['fotos']:
        for foto_url in document['fotos']:
            try:
                public_id = foto_url.split('/')[7].split('.')[0]
                cloudinary.uploader.destroy(public_id)

            except Exception as e:
                print(f"Erro ao deletar a imagem: {e}")
                return jsonify({'error': 'Erro ao deletar a imagem'}), 500
    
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

    documents = collection.find(query).skip(skip).limit(per_page).sort('_id',-1)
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
            '_id': str(document.get('_id')),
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


@rotasPetController.route('/clearPets', methods=['GET', 'HEAD'])
def clearPets():
    documents = list(collection.find({}))
    date_now = datetime.now()
    dias_ate_delecao = 30
    
    deleted_pets = []
    total_deleted = 0

    for doc in documents:
        doc['_id'] = str(doc['_id'])
        
        if doc.get('dataAdocao'):
            data_adocao = datetime.strptime(doc['dataAdocao'], '%Y-%m-%d')
            
            if data_adocao < date_now - timedelta(days=dias_ate_delecao):
                if doc.get('fotos'):
                    for foto_url in doc['fotos']:
                        try:
                            # Verifica se é URL ou não
                            if not foto_url.startswith("http"):
                                continue
                            # Extrai o public_id da URL da imagem
                            public_id = foto_url.split('/')[7].split('.')[0]
                            
                            # Deleta a imagem do Cloudinary
                            cloudinary.uploader.destroy(public_id)
                        except Exception as e:
                            print(f"Erro ao deletar a foto {foto_url}: {e}")
                            return jsonify({'error': 'Erro ao deletar as fotos no Cloudinary'}), 500

                deleted_pets.append(doc['nome'])
                total_deleted += 1
                collection.delete_one({'_id': ObjectId(doc['_id'])})
                

    return jsonify({
        'total_deleted': total_deleted,
        'deleted_pets': deleted_pets
    })
