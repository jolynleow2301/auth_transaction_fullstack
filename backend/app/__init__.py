from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager

from app.config import Config

jwt = JWTManager()


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    CORS(app, resources={r"/api/*": {"origins": app.config["FRONTEND_ORIGIN"]}})
    jwt.init_app(app)

    return app
