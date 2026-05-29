import os

from flask import Flask
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy

BASE_DIR = os.path.abspath(os.path.dirname(__file__))

app = Flask(
    __name__,
    template_folder="templates",
    static_folder="static",
    static_url_path="/static"
)

app.config.update(
    SQLALCHEMY_DATABASE_URI="sqlite:///" + os.path.join(BASE_DIR, "database.db"),
    SQLALCHEMY_TRACK_MODIFICATIONS=False,
    SECRET_KEY=os.environ.get("SECRET_KEY", "codearena_secret_key"),
)

# Initialize extensions
db = SQLAlchemy(app)
CORS(app)

# Import models and routes after extensions are initialized
from models.user_model import User
from routes.auth_routes import auth_bp
from routes.main_routes import main_bp

app.register_blueprint(auth_bp)
app.register_blueprint(main_bp)

# Create database if it does not already exist
with app.app_context():
    db.create_all()
    print("Database created successfully.")

if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)