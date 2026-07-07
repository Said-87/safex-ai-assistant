from flask import Flask, render_template, request, jsonify
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np
import json

app = Flask(__name__)

# Load AI model
model = SentenceTransformer("all-MiniLM-L6-v2")

# Load FAQ dataset
with open("faq.json", "r", encoding="utf-8") as file:
    faq_data = json.load(file)

# Create lists
all_patterns = []
all_answers = []

for item in faq_data:
    for pattern in item["patterns"]:
        all_patterns.append(pattern)
        all_answers.append(item["answer"])

# Convert all patterns to embeddings (only once when the app starts)
pattern_embeddings = model.encode(all_patterns)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():

    user_message = request.json["message"]

    # Convert user message to embedding
    user_embedding = model.encode([user_message])

    # Compare with every pattern
    similarities = cosine_similarity(
        user_embedding,
        pattern_embeddings
    )[0]

    best_index = np.argmax(similarities)

    confidence = float(similarities[best_index])

    if confidence > 0.55:

        answer = all_answers[best_index]

    else:

        answer = (
            "I'm not sure I understood your question.\n\n"
            "Try asking about:\n"
            "• Services\n"
            "• Website Development\n"
            "• Cloud Solutions\n"
            "• Cybersecurity\n"
            "• Contact Information"
        )

    return jsonify({
        "response": answer,
        "confidence": round(confidence, 2)
    })


if __name__ == "__main__":
    app.run(debug=True)