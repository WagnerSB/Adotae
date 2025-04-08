from functools import wraps
from bson import ObjectId
from flask import Flask, request, jsonify, Blueprint
from flask_cors import CORS
from pymongo import MongoClient
import os
from dotenv import load_dotenv
from email_validator import validate_email, EmailNotValidError
from routes.login import onlyNumbers, token_required, validateCEP
from flask_mail import Mail, Message

load_dotenv()

rotasProfileController = Blueprint('profileController', __name__)
app = Flask(__name__)

# Configuração do MongoDB
URL = os.getenv('URL')
client = MongoClient(URL)
db = client['PETs']
users = db['ONGs']

SECRET_KEY = os.getenv('SECRET_KEY')
    
@rotasProfileController.route('/update_ong', methods=['PUT'])
@token_required
def update_ong(current_user):
    data = request.get_json()

    allowed_fields = {
        'ong_name', 'responsavel', 'cep', 'address',
        'website', 'instagram', 'phone'
    }

    invalid_fields = set(data.keys()) - allowed_fields
    if invalid_fields:
        return jsonify({'error': f'Campos inválidos: {", ".join(invalid_fields)}'}), 400

    fields_to_update = {}
    fields_to_unset = {}

    if 'ong_name' in data:
        if data['ong_name']:
            fields_to_update['ong_name'] = data['ong_name']

    if 'responsavel' in data:
        if data['responsavel']:
            fields_to_update['responsavel'] = data['responsavel']

    if 'cep' in data:
        if data['cep']:
            cep = onlyNumbers(data['cep'])
            if not validateCEP(cep):
                return jsonify({'error': 'CEP inválido'}), 400
            fields_to_update['cep'] = cep

    if 'address' in data:
        if data['address']:
            fields_to_update['address'] = data['address']

    if 'website' in data:
        if data['website']:
            fields_to_update['website'] = data['website']
        else:
            fields_to_unset['website'] = ""

    if 'instagram' in data:
        if data['instagram']:
            fields_to_update['instagram'] = data['instagram']
        else:
            fields_to_unset['instagram'] = ""

    if 'phone' in data:
        if data['phone']:
            phone = onlyNumbers(data['phone'])
            fields_to_update['phone'] = phone

    if not fields_to_update and not fields_to_unset:
        return jsonify({'error': 'Nenhuma informação válida para atualizar ou remover'}), 400

    update_query = {}
    if fields_to_update:
        update_query['$set'] = fields_to_update
    if fields_to_unset:
        update_query['$unset'] = fields_to_unset

    result = users.update_one({'_id': ObjectId(current_user)}, update_query)

    return jsonify({'message': 'Informações atualizadas com sucesso'}), 200

# 