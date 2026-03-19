from flask import Flask, request, jsonify
from flask_cors import CORS
from transformers import AutoTokenizer, AutoModelForSequenceClassification
import torch
import torch.nn.functional as F

app = Flask(__name__)
CORS(app)

MODEL_PATH = "onkarsarambale11/legal-doc-classifier"
label_names = ["Property Deed", "Court Order", "Rental Agreement", "Legal Notice"]

print("Loading model...")
tokenizer = AutoTokenizer.from_pretrained(MODEL_PATH)
model = AutoModelForSequenceClassification.from_pretrained(MODEL_PATH)
model.eval()
print("Model ready!")

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()

    if not data or "text" not in data:
        return jsonify({"error": "No text provided"}), 400

    text = data["text"].strip()
    if len(text) < 10:
        return jsonify({"error": "Text too short"}), 400

    inputs = tokenizer(
        text,
        return_tensors="pt",
        truncation=True,
        max_length=128,
        padding="max_length"
    )

    with torch.no_grad():
        outputs = model(**inputs)

    probs = F.softmax(outputs.logits, dim=1)[0]
    pred_idx = torch.argmax(probs).item()

    return jsonify({
        "document_type": label_names[pred_idx],
        "confidence": round(probs[pred_idx].item() * 100, 2),
        "all_scores": {
            label_names[i]: round(probs[i].item() * 100, 2)
            for i in range(len(label_names))
        }
    })

@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "running"})

if __name__ == "__main__":
    app.run(debug=True, port=5000)