from huggingface_hub import login, HfApi
from transformers import AutoTokenizer, AutoModelForSequenceClassification

# Login
login(token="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")  # replace with your actual token

# Upload model
model = AutoModelForSequenceClassification.from_pretrained("./legal_classifier_final")
tokenizer = AutoTokenizer.from_pretrained("./legal_classifier_final")

model.push_to_hub("onkarsarambale11/legal-doc-classifier")
tokenizer.push_to_hub("onkarsarambale11/legal-doc-classifier")

print("Model uploaded successfully!")