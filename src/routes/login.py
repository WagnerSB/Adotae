from functools import wraps
from bson import ObjectId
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

from flask_mail import Mail, Message

load_dotenv()

rotasLogin = Blueprint('login', __name__)

# Configuração Flask mail para enviar email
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
FRONT_URL = os.getenv('FRONT_URL')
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

def onlyNumbers(content):
    return re.sub('[^0-9]', '', content)

def validatecpf_cnpj(cpf_cnpj):
    cpf_cnpj = onlyNumbers(cpf_cnpj)
    if len(cpf_cnpj) != 14 and len(cpf_cnpj) != 11:
        return False
    return True

def validateCEP(cep):
    cep = onlyNumbers(cep)
    if len(cep) != 8:
        return False
    return True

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
    
    email = data.get('email').lower()
    password = data.get('password')

    ong_name = data.get('ong_name')
    cpf_cnpj = onlyNumbers(data.get('cpf_cnpj'))
    responsavel = data.get('responsavel')
    cep = onlyNumbers(data.get('cep'))
    address = data.get('address')
    
    instagram = data.get('instagram')

    if instagram.startswith("@"):
        instagram = instagram[1:]

    phone = onlyNumbers(data.get('phone'))

    if ong_name is None or ong_name == '':
        return jsonify({'error': 'Nome da ONG não informado'}), 400

    if phone is None or phone == '':
        return jsonify({'error': 'Telefone não informado'}), 400
    
    phone_regex = r'^0?([1-9][0-9])((?:9[0-9]{8})|(?:[2-5][0-9]{7}))$'


    if not re.match(phone_regex, phone):
        return jsonify({'error': 'Telefone inválido'}), 400
    
    if responsavel is None or responsavel == '':
        return jsonify({'error': 'Nome do responsável não informado'}), 400

    if validateCEP(cep) == False:
        return jsonify({'error': 'CEP inválido ou não informado'}), 400

    if address is None or address == '':
        return jsonify({'error': 'Endereço não informado'}), 400

    if users.find_one({'email': email}):
        return jsonify({'error': 'Usuário já existe'}), 400
    
    try:
        validate_email(email, check_deliverability=False)
    except EmailNotValidError as e:
        return jsonify({'error': 'Email inválido'}), 400
    
    if check_password_strength(password) == False:
        return jsonify({'error': 'Senha fraca'}), 400
    
    if users.find_one({'cpf_cnpj': cpf_cnpj}):
        return jsonify({'error': 'CPF/CNPJ já utilizado'}), 400

    if validatecpf_cnpj(cpf_cnpj) == False:
        return jsonify({'error': 'CPF/CNPJ inválido'}), 400
    
    if instagram and len(instagram) > 30:
        return jsonify({'error': 'Instagram inválido (não pode ter mais de 30 caracteres)'}), 400

    if instagram and ((not re.match(r'^[A-Za-z0-9_.]+$', instagram)) or ' ' in instagram):
        return jsonify({'error': 'Instagram inválido (deve ter apenas letras, números, underline e ponto)'}), 400
    
    hashed_password = hash_password(password)
    
    user_data = {
        'email': email,
        'password': hashed_password,
        'ong_name': ong_name,
        'cpf_cnpj': cpf_cnpj,
        'responsavel': responsavel,
        'cep': cep,
        'address': address,
        'phone':phone,
        'verified': False
    }

    users.insert_one(user_data)

    return jsonify({'message': 'Usuário registrado com sucesso'}), 201


@rotasLogin.route('/login', methods=['POST'])
def login():
    data = request.get_json()

    email = data.get('email').lower()
    password = data.get('password')

    user = users.find_one({'email': email})
    if not user or not check_password(user['password'], password):
        return jsonify({'error': 'Invalid credentials'}), 401
    
    if not user.get('verified', False): 
        return jsonify({'error': 'User not verified'}), 403
    
    ong_name = user['ong_name']
    ong_uuid = str(user['_id'])
    token = generate_token(str(user['_id']))
    return jsonify({'token': token, 'name': ong_name, 'uuid': ong_uuid}), 200


@rotasLogin.route('/password_forgot', methods=['POST'])
def forgot_password():
    data = request.get_json()

    email = data.get('email').lower()

    user = users.find_one({'email': email})

    if user:
        token = os.urandom(20).hex()
        salt = bcrypt.gensalt()
        hashed_token = bcrypt.hashpw(token.encode('utf-8'), salt)
        users.update_one({'email': email}, {'$set': {'reset_token': hashed_token}})

        reset_link = f"{FRONT_URL}reset_password?token={token}&email={email}"
        try:
            send_email(email, reset_link)
        except Exception as e:
            return jsonify({'message': f'Erro ao enviar email'}), 500
    else:
        return jsonify({'message': f'Erro ao enviar email'}), 502
        

    return jsonify({'message': 'Email sent'}), 200

@rotasLogin.route('/password_reset', methods=['POST'])
def reset_password():
    data = request.get_json()

    email = data.get('email', '').strip().lower()
    token = data.get('reset_token')
    new_password = data.get('new_password')

    if not email or not token or not new_password:
        return jsonify({'error': 'Email, token e nova senha são obrigatórios'}), 400

    user = users.find_one({'email': email})

    if not user:
        return jsonify({'error': 'Usuário não encontrado'}), 404

    if not user.get('reset_token'):
        return jsonify({'error': 'Nenhum token de redefinição encontrado'}), 400

    if not bcrypt.checkpw(token.encode(), user['reset_token']):
        return jsonify({'error': 'Token inválido'}), 401

    if not check_password_strength(new_password):
        return jsonify({'error': 'Senha fraca'}), 400

    hashed_password = hash_password(new_password)

    users.update_one({'email': email}, {'$set': {'password': hashed_password}, '$unset': {'reset_token': ""}})
    
    return jsonify({'message': 'Senha atualizada com sucesso'}), 200

@rotasLogin.route('/change_password', methods=['POST'])
@token_required
def change_password(current_user):
    data = request.get_json()

    old_password = data.get('old_password')
    new_password = data.get('new_password')

    if not old_password or not new_password:
        return jsonify({'message': 'Senha antiga e nova senha são obrigatórias'}), 400

    if old_password == new_password:
        return jsonify({'message': 'A nova senha deve ser diferente da antiga'}), 400

    user = users.find_one({'_id': ObjectId(current_user)})

    if not user:
        return jsonify({'message': 'Usuário não encontrado'}), 404

    if not check_password(user['password'], old_password):
        return jsonify({'message': 'Senha antiga inválida'}), 401

    if not check_password_strength(new_password):
        return jsonify({'message': 'Senha fraca'}), 401 


    hashed_password = hash_password(new_password)

    users.update_one({'_id': ObjectId(current_user)}, {'$set': {'password': hashed_password}})
    
    return jsonify({'message': 'Senha atualizada com sucesso'}), 200

def send_email(email, reset_link):
    try:
        with app.app_context():
            msg = Message(
                subject="Redefinição de Senha",
                recipients=[email],
                body=f"Olá,\n\nVocê solicitou a redefinição de sua senha. Clique no link abaixo para redefinir a sua senha:\n\n{reset_link}\n\nSe você não solicitou a redefinição de senha, por favor, ignore este e-mail."
            )
            mail.send(msg)
    except Exception as e:
        raise Exception(e)