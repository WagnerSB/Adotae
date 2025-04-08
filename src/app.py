from flask import Flask, send_from_directory
from flask_cors import CORS

from routes.petController import rotasPetController
from routes.blogController import rotasBlogController
from routes.login import rotasLogin
from routes.profileController import rotasProfileController
app = Flask(__name__)


CORS(app, resources={r"/*": {"origins":"*", "allow_headers":["Content-Type","X-Access-Token"]}})
app.config['UPLOAD_FOLDER'] = 'uploads'

@rotasPetController.route('/uploads/<filename>')
def download_images(filename):
    return  send_from_directory(app.config['UPLOAD_FOLDER'], filename)

app.register_blueprint(rotasPetController)
app.register_blueprint(rotasLogin)
app.register_blueprint(rotasBlogController)
app.register_blueprint(rotasProfileController)

if __name__ == '__main__':
    app.run(debug=True, port=3000)
