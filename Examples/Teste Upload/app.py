from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from werkzeug.utils import secure_filename

app = Flask(__name__)

# Habilitar CORS para as origens específicas
CORS(app, resources={r"/*": {"origins": ["http://localhost:5173", "http://127.0.0.1:5500"], "allow_headers": ["X-Access-Token", "Content-Type"]}})

app.config['UPLOAD_FOLDER'] = 'uploads'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # Limite de 16MB

@app.route('/create', methods=['POST'])
def create():
    data = request.json
    # fotos vão estar em base64
    fotos = data.pop('fotos', None)  # Remove "fotos" do dicionário, se existir

    print("Data (sem fotos):", str(data))


    return jsonify({"message": "Cadastro realizado com sucesso!"}), 200

if __name__ == '__main__':
    app.run(debug=True, port=3000)
