from flask import Flask


from routes.petController import rotasPetCrontoller
app = Flask(__name__)


app.register_blueprint(rotasPetCrontoller)




if __name__ == '__main__':
    app.run(debug=True, port=3000)