from functools import wraps
from flask import Flask, request, jsonify, Blueprint
from flask_cors import CORS
from pymongo import MongoClient
import bcrypt
import jwt
import datetime
import os
import re
from dotenv import load_dotenv
from email_validator import validate_email, EmailNotValidError


load_dotenv()

rotasLogin = Blueprint('login', __name__)


#app = Flask(__name__)

# Configuração do MongoDB
URL = os.getenv('URL')
client = MongoClient(URL)
db = client['PETs']
users = db['ONGs']

SECRET_KEY = os.getenv('SECRET_KEY')

def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
        if 'x-access-token' in request.headers:
            token = request.headers['x-access-token']
        
        if not token:
            return jsonify({'message': 'Token is missing!'}), 401
        
        try:
            data = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
            current_user = data['user_id']
        except:
            return jsonify({'message': 'Token is invalid!'}), 401
        
        return f(current_user, *args, **kwargs)
    
    return decorated

def check_password_strength(password):
    if len(password) < 8:
        return False
    if not re.search(r'[A-Z]', password):
        return False
    if not re.search(r'[a-z]', password):
        return False
    if not re.search(r'[0-9]', password):
        return False
    if not re.search(r'[!@#$%^&*(),.?":{}|<>]', password):
        return False
    
    return True

def hash_password(password):
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())

def check_password(stored_password, provided_password):
    return bcrypt.checkpw(provided_password.encode('utf-8'), stored_password)

def generate_token(user_id):
    expiration = datetime.datetime.utcnow() + datetime.timedelta(hours=1)
    token = jwt.encode({'user_id': user_id, 'exp': expiration}, SECRET_KEY, algorithm='HS256')
    return token

def decode_token(token):
    try:
        decoded = jwt.decode(token, SECRET_KEY, algorithms=['HS256'])
        return decoded['user_id']
    except jwt.ExpiredSignatureError:
        return None
    except jwt.InvalidTokenError:
        return None

@rotasLogin.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    
    email = data.get('email')
    password = data.get('password')

    ong_name = data.get('ong_name')
    cnpj = data.get('cnpj')
    responsavel = data.get('responsavel')
    cep = data.get('cep')
    address = data.get('address')
    
    website = data.get('website')
    instagram = data.get('instagram')

    if users.find_one({'email': email}):
        return jsonify({'error': 'Usuário já existe'}), 400
    
    try:
        validate_email(email, check_deliverability=False)
    except EmailNotValidError as e:
        return jsonify({'error': 'Email inválido'}), 400
    
    if check_password_strength(password) == False:
        return jsonify({'error': 'Senha fraca'}), 400
    
    if users.find_one({'cnpj': cnpj}) or len(cnpj) < 14:
        return jsonify({'error': 'CNPJ inválido'}), 400
    
    hashed_password = hash_password(password)
    
    user_data = {
        'email': email,
        'password': hashed_password,
        'ong_name': ong_name,
        'cnpj': cnpj,
        'responsavel': responsavel,
        'cep': cep,
        'address': address,
    }
    
    if website is not None:
        user_data['website'] = website
    if instagram is not None:
        user_data['instagram'] = instagram

    users.insert_one(user_data)

    return jsonify({'message': 'Usuário registrado com sucesso'}), 201

@rotasLogin.route('/login', methods=['POST'])
def login():
    data = request.get_json()

    email = data.get('email')
    password = data.get('password')
    print(data)

    user = users.find_one({'email': email})
    print(user)
    if not user or not check_password(user['password'], password):
        return jsonify({'error': 'Credenciais inválidas'}), 401
    
    ong_name = user['ong_name']
    ong_uuid = str(user['_id'])
    token = generate_token(str(user['_id']))
    print("AAAAAA")
    return jsonify({'token': token, 'name': ong_name, 'uuid': ong_uuid}), 200

@rotasLogin.route('/protected', methods=['GET'])
def protected():
    token = request.headers.get('Authorization')
    if not token:
        return jsonify({'error': 'Token é necessário'}), 401

    user_id = decode_token(token)
    if not user_id:
        return jsonify({'error': 'Token inválido ou expirado'}), 401

    return jsonify({'message': 'Acesso permitido', 'user_id': user_id}), 200

