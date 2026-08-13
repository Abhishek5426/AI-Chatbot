from flask import Flask, render_template, request, jsonify
from google import genai
from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv()

# Create Flask application
app = Flask(__name__)

# Get Gemini API key
api_key = os.getenv("GEMINI_API_KEY")

# Create Gemini client
client = genai.Client(api_key=api_key)


# Home page
@app.route("/")
def home():
    return render_template("index.html")


# Chat API
@app.route("/chat", methods=["POST"])
def chat():

    data = request.get_json()

    user_message = data.get("message")

    if not user_message:
        return jsonify({
            "error": "Message is empty"
        }), 400

    response = client.models.generate_content(
        model="gemini-3-flash-preview",
        contents=user_message
    )

    return jsonify({
        "response": response.text
    })


# Start server
if __name__ == "__main__":
    app.run(debug=True)