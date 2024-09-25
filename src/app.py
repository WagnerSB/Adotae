from flask import Flask


from routes.petController import rotasPetCrontoller
from routes.login import rotasLogin
app = Flask(__name__)


app.register_blueprint(rotasPetCrontoller)
app.register_blueprint(rotasLogin)



if __name__ == '__main__':
    app.run(debug=True, port=3000)