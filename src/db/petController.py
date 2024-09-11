from flask import Flask, request, jsonify
from pymongo import MongoClient
from bson.objectid import ObjectId
from dotenv import load_dotenv
import os
app = Flask(__name__)

# Conectando ao MongoDB
URL = os.getenv('URL')
client = MongoClient(URL)
# Selecionar o banco de dados 'AdoteUmPET'
db = client['PETs']

# Selecionar a coleção 'PETS'
collection = db['Pets']

# Função para formatar documentos MongoDB para JSON
def mongo_to_json(document):
    document['_id'] = str(document['_id'])  # Converte ObjectId para string
    return document

# CREATE
@app.route('/create', methods=['POST'])
def create_document():
    data = request.json
    print(data)
    result = collection.insert_one(data)
    print(result)
    return jsonify({'_id': str(result.inserted_id)}), 201

# READ
@app.route('/read/<id>', methods=['GET'])
def read_document(id):
    document = collection.find_one({'_id': ObjectId(id)})
    nome = document['nome']
    print(nome)
    if document:
        return jsonify(mongo_to_json(document))
    else:
        return jsonify({'error': 'Document not found'}), 404

# UPDATE
@app.route('/update/<id>', methods=['PUT'])
def update_document(id):
    data = request.json
    result = collection.update_one({'_id': ObjectId(id)}, {'$set': data})
    if result.matched_count:
        return jsonify({'message': 'Document updated successfully'})
    else:
        return jsonify({'error': 'Document not found'}), 404

# DELETE
@app.route('/delete/<id>', methods=['DELETE'])
def delete_document(id):
    result = collection.delete_one({'_id': ObjectId(id)})
    if result.deleted_count:
        return jsonify({'message': 'Document deleted successfully'})
    else:
        return jsonify({'error': 'Document not found'}), 404

if __name__ == '__main__':
    app.run(debug=True, port=3000)
