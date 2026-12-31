from flask import Flask
from flask_cors import CORS

from app.config import Config
from app.routes.auth_routes import auth_bp
from app.routes.transaction_routes import transaction_bp


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    CORS(
        app,
        resources={r"/api/*": {"origins": app.config["FRONTEND_ORIGIN"]}},
        supports_credentials=True,
    )

    app.register_blueprint(auth_bp)
    app.register_blueprint(transaction_bp)

    return app
