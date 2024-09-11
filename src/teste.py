
from flask import Flask, request, render_template_string

app = Flask(__name__)

# Rota para o método GET
@app.route('/teste', methods=['GET'])
def index():
    return "Teste",200

# Rota para o método POST
@app.route('/submit', methods=['POST'])
def submit():
    data = request.get_json()
    username = data['username']
    return f'Nome recebido: {username}'

if __name__ == '__main__':
    app.run(port=3000)