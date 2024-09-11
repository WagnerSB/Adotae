from flask import Flask, request, jsonify
from pymongo import MongoClient
import bcrypt
import jwt
import datetime
import os
from dotenv import load_dotenv

app = Flask(__name__)

# Configuração do MongoDB
URL = os.getenv('URL')
client = MongoClient(URL)
db = client['PETs']
users = db['ONGs']

SECRET_KEY = os.getenv('SECRET_KEY')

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

@app.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')

    if users.find_one({'username': username}):
        return jsonify({'error': 'Usuário já existe'}), 400

    hashed_password = hash_password(password)
    users.insert_one({'username': username, 'password': hashed_password})

    return jsonify({'message': 'Usuário registrado com sucesso'}), 201

@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')

    user = users.find_one({'username': username})
    if not user or not check_password(user['password'], password):
        return jsonify({'error': 'Credenciais inválidas'}), 401

    token = generate_token(str(user['_id']))
    return jsonify({'token': token}), 200

@app.route('/protected', methods=['GET'])
def protected():
    token = request.headers.get('Authorization')
    if not token:
        return jsonify({'error': 'Token é necessário'}), 401

    user_id = decode_token(token)
    if not user_id:
        return jsonify({'error': 'Token inválido ou expirado'}), 401

    return jsonify({'message': 'Acesso permitido', 'user_id': user_id}), 200

if __name__ == '__main__':
    app.run(debug=True, port = 4000)
