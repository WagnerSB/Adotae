from functools import wraps
import re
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
app.config['MAIL_SERVER'] = 'smtp.gmail.com'
app.config['MAIL_PORT'] = 587
app.config['MAIL_USE_TLS'] = True
app.config['MAIL_USE_SSL'] = False
app.config['MAIL_USERNAME'] = os.getenv('SENDER_EMAIL')
app.config['MAIL_PASSWORD'] = os.getenv('SENDER_PASSWORD')
app.config['MAIL_DEFAULT_SENDER'] = os.getenv('SENDER_EMAIL')
mail = Mail(app)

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
        'ong_name', 'responsavel', 'cep', 'address', 'instagram', 'phone'
    }

    invalid_fields = set(data.keys()) - allowed_fields
    if invalid_fields:
        return jsonify({'error': f'Campos inválidos: {", ".join(invalid_fields)}'}), 400

    fields_to_update = {}
    fields_to_unset = {}

    if 'ong_name' in data and data['ong_name']:
        fields_to_update['ong_name'] = data['ong_name']
    else:
        return jsonify({'error': 'Nome da ONG não pode ser vazio'}), 400

    if 'responsavel' in data and data['responsavel']:
        fields_to_update['responsavel'] = data['responsavel']
    else:
        return jsonify({'error': 'Responsável não pode ser vazio'}), 400

    if 'cep' in data and data['cep']:
        cep = onlyNumbers(data['cep'])
        if not validateCEP(cep):
            return jsonify({'error': 'CEP inválido'}), 400
        fields_to_update['cep'] = cep
    else:
        return jsonify({'error': 'CEP não pode ser vazio'}), 400

    if 'address' in data and data['address']:
        fields_to_update['address'] = data['address']
    else:
        return jsonify({'error': 'Endereço não pode ser vazio'}), 400


    if 'instagram' in data and data['instagram']:
        instagram = data['instagram']
        if instagram.startswith("@"):
            instagram = instagram[1:]
        if instagram and len(instagram) > 30:
            return jsonify({'error': 'Instagram inválido (não pode ter mais de 30 caracteres)'}), 400
        if instagram and ((not re.match(r'^[A-Za-z0-9_.]+$', instagram)) or ' ' in instagram):
            return jsonify({'error': 'Instagram inválido (deve ter apenas letras, números, "." e "_"'}), 400
        fields_to_update['instagram'] = instagram
    else:
        fields_to_unset['instagram'] = ""

    if 'phone' in data and data['phone']:
            phone = onlyNumbers(data['phone'])
            if not phone:
                return jsonify({'error': 'Telefone inválido'}), 400
            fields_to_update['phone'] = phone
    else:
        return jsonify({'error': 'Telefone não pode ser vazio'}), 400
    
    if not fields_to_update and not fields_to_unset:
        return jsonify({'error': 'Nenhuma informação válida para atualizar ou remover'}), 400

    update_query = {}
    if fields_to_update:
        update_query['$set'] = fields_to_update
    if fields_to_unset:
        update_query['$unset'] = fields_to_unset

    result = users.update_one({'_id': ObjectId(current_user)}, update_query)

    return jsonify({'message': 'Informações atualizadas com sucesso'}), 200

@rotasProfileController.route('/get_ong/<string:ong_id>', methods=['GET'])
@token_required
def get_ong_by_id(current_user, ong_id):
    try:
        ong = users.find_one({'_id': ObjectId(ong_id)}, {'password': 0, 'reset_token': 0})
        if not ong:
            return jsonify({'error': 'ONG não encontrada'}), 404

        # Converta ObjectId para string
        ong['_id'] = str(ong['_id'])
        return jsonify(ong), 200

    except Exception as e:
        return jsonify({'error': 'ID inválido ou erro interno', 'details': str(e)}), 400

@rotasProfileController.route('/get_ong_by_id/<string:ong_id>', methods=['GET'])
def get_ong_profile(ong_id):
    try:
        ong = users.find_one({'_id': ObjectId(ong_id)}, {
            'password': 0, 'reset_token': 0, 'cnpj' : 0, 'address': 0, 'cep': 0, 'email': 0
        })

        if not ong:
            return jsonify({'error': 'ONG não encontrada'}), 404

        # Converta ObjectId para string
        ong['_id'] = str(ong['_id'])
        return jsonify(ong), 200

    except Exception as e:
        return jsonify({'error': 'ID inválido ou erro interno', 'details': str(e)}), 400

@rotasProfileController.route('/get_ongs_unverified/', methods=['GET'])
@token_required
def get_ongs_unverified(current_user):
    try:

        unverified_ongs = list(users.find({'verified': False}))

        for ong in unverified_ongs:
            ong['_id'] = str(ong['_id'])
            ong['password'] = 0
            ong['reset_token'] = 0
        
        return jsonify(unverified_ongs), 200
    except Exception as e:
        return jsonify({'error': 'Erro ao buscar ongs não verificadas', 'details': str(e)}), 400

@rotasProfileController.route('/verify_ong/<string:uuid>', methods=['PUT'])
@token_required
def verify_ong(current_user, uuid):
    try:
        result = users.update_one(
            {'_id': ObjectId(uuid)},
            {'$set': {'verified': True}}
        )

        if result.matched_count == 0:
            return jsonify({'error': 'ONG não encontrada'}), 404

        return jsonify({'message': 'ONG verificada com sucesso'}), 200

    except Exception as e:
        return jsonify({'error': 'Erro ao verificar ONG', 'details': str(e)}), 400

@rotasProfileController.route('/disapprove_ong/<string:uuid>', methods=['DELETE'])
@token_required
def not_verify_ong(current_user, uuid):
    try:

        result = users.find_one(
            {'_id': ObjectId(uuid),
             'verified': False}
        )

        if not result:
            return jsonify({'error': 'ONG não encontrada ou já verificada'}), 404
        else:
            email = result.get('email')
            #print(email)

        delete_result = users.delete_one(
            {'_id': ObjectId(uuid)}
        )

        if delete_result.deleted_count == 0:
            return jsonify({'error': 'ONG não encontrada'}), 404
        else:
            try:
                send_email(email)
            except Exception as e:
                return jsonify({'message': f'Erro ao enviar email'}), 500
                #print(e)
        return jsonify({'message': 'ONG reprovada'}), 200
    
    except Exception as e:
        return jsonify({'error': 'Erro ao reprovar ONG', 'details': str(e)}), 400
    
def send_email(email):
    try:
        with app.app_context():
            msg = Message(
                subject="Cadastro reprovado",
                recipients=[email],
                body=f"Olá,\n\nSua ONG foi reprovada"
            )
            mail.send(msg)
    except Exception as e:
        raise Exception(e)
        # print("send")
        # print(e)