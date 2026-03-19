# ⚖️ Indian Legal Document Classifier

A fine-tuned BERT model that classifies Indian legal documents into 4 categories with **92% accuracy**.

## 🔗 Links
- **Live Demo:** [Hugging Face Spaces](https://huggingface.co/spaces/onkarsarambale11/legal-doc-classifier)
- **Model:** [Hugging Face Hub](https://huggingface.co/onkarsarambale11/legal-doc-classifier)

## 📌 What it does
Paste any Indian legal document text and the model instantly classifies it into:
| Document Type | Example |
|---|---|
| Property Deed | Sale deed, conveyance deed |
| Court Order | High court judgments, injunctions |
| Rental Agreement | Lease agreements, tenancy contracts |
| Legal Notice | Demand notices, cease and desist |

## 🧠 Model
- **Base model:** `bert-base-uncased`
- **Fine-tuned on:** Custom Indian legal document dataset
- **Accuracy:** 92% on test set
- **F1 Score:** 0.91 weighted average
- **Classes:** 4 (Property Deed, Court Order, Rental Agreement, Legal Notice)

## 🛠️ Tech Stack
| Layer | Technology |
|---|---|
| ML Model | PyTorch + Hugging Face Transformers |
| Base Model | BERT (bert-base-uncased) |
| Backend API | Flask + Flask-CORS |
| Frontend | React.js (Vite) |
| Model Hosting | Hugging Face Hub |
| App Deployment | Hugging Face Spaces + Gradio |

## 🚀 Run Locally

### Backend
```bash
cd backend
pip install -r requirements.txt
python app.py
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`

## 📊 Results
```
Classification Report:
                  precision  recall  f1-score  support
   Property Deed     1.00    0.67      0.80       3
     Court Order     0.75    1.00      0.86       3
Rental Agreement     1.00    1.00      1.00       3
    Legal Notice     1.00    1.00      1.00       3

        accuracy                        0.92      12
```

## 💡 Use Case
This project is directly relevant to **legal-tech** and **prop-tech** domains — specifically for automating document classification in property due diligence workflows.

## 👨‍💻 Author
**Onkar Sarambale**
- GitHub: [@Onkar4160](https://github.com/Onkar4160)
- LinkedIn: [onkar-sarambale](https://linkedin.com/in/onkar-sarambale)
- Portfolio: [onkarsarambale-portfolio.vercel.app](https://onkarsarambale-portfolio.vercel.app)
