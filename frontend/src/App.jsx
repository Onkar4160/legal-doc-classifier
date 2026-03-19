import { useState } from "react"

const LABELS = ["Property Deed", "Court Order", "Rental Agreement", "Legal Notice"]

const COLORS = {
  "Property Deed":    { bg: "#EAF3DE", text: "#3B6D11", bar: "#639922" },
  "Court Order":      { bg: "#FAECE7", text: "#993C1D", bar: "#D85A30" },
  "Rental Agreement": { bg: "#E1F5EE", text: "#0F6E56", bar: "#1D9E75" },
  "Legal Notice":     { bg: "#FAEEDA", text: "#854F0B", bar: "#BA7517" },
}

export default function App() {
  const [text, setText] = useState("")
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const predict = async () => {
    if (!text.trim()) return
    setLoading(true)
    setError("")
    setResult(null)

    try {
      const res = await fetch("http://localhost:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text })
      })
      const data = await res.json()
      if (data.error) setError(data.error)
      else setResult(data)
    } catch {
      setError("Cannot connect to backend. Make sure Flask is running.")
    } finally {
      setLoading(false)
    }
  }

  const color = result ? COLORS[result.document_type] : null

  return (
    <div style={{ minHeight: "100vh", background: "#f9f9f7", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
      <div style={{ width: "100%", maxWidth: "640px" }}>

        <div style={{ marginBottom: "28px" }}>
          <h1 style={{ fontSize: "22px", fontWeight: "600", margin: "0 0 6px", color: "#1a1a1a" }}>
            Legal Document Classifier
          </h1>
          <p style={{ fontSize: "14px", color: "#666", margin: 0 }}>
            Powered by BERT fine-tuned on Indian legal text · 92% accuracy
          </p>
        </div>

        <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e8e8e4", padding: "20px", marginBottom: "16px" }}>
          <label style={{ fontSize: "13px", fontWeight: "500", color: "#444", display: "block", marginBottom: "8px" }}>
            Paste legal document text
          </label>
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="e.g. This sale deed is executed at Pune and the property is free from all encumbrances..."
            rows={5}
            style={{ width: "100%", fontSize: "14px", padding: "10px", border: "1px solid #e0e0d8", borderRadius: "8px", resize: "vertical", fontFamily: "inherit", boxSizing: "border-box", outline: "none", color: "#222", background: "#fafaf8" }}
          />
          <button
            onClick={predict}
            disabled={loading || !text.trim()}
            style={{ marginTop: "12px", width: "100%", padding: "10px", background: loading ? "#bbb" : "#534AB7", color: "#fff", border: "none", borderRadius: "8px", fontSize: "14px", fontWeight: "500", cursor: loading ? "not-allowed" : "pointer" }}
          >
            {loading ? "Classifying..." : "Classify Document"}
          </button>
        </div>

        {error && (
          <div style={{ background: "#FCEBEB", border: "1px solid #F09595", borderRadius: "8px", padding: "12px 16px", fontSize: "13px", color: "#A32D2D", marginBottom: "16px" }}>
            {error}
          </div>
        )}

        {result && color && (
          <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e8e8e4", padding: "20px" }}>

            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{ background: color.bg, borderRadius: "8px", padding: "10px 16px" }}>
                <div style={{ fontSize: "11px", color: color.text, fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.5px" }}>Document Type</div>
                <div style={{ fontSize: "18px", fontWeight: "600", color: color.text, marginTop: "2px" }}>{result.document_type}</div>
              </div>
              <div style={{ background: "#f4f4f0", borderRadius: "8px", padding: "10px 16px" }}>
                <div style={{ fontSize: "11px", color: "#666", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.5px" }}>Confidence</div>
                <div style={{ fontSize: "18px", fontWeight: "600", color: "#222", marginTop: "2px" }}>{result.confidence}%</div>
              </div>
            </div>

            <div style={{ fontSize: "13px", fontWeight: "500", color: "#444", marginBottom: "10px" }}>All scores</div>
            {LABELS.map(label => (
              <div key={label} style={{ marginBottom: "10px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                  <span style={{ fontSize: "13px", color: "#444" }}>{label}</span>
                  <span style={{ fontSize: "13px", fontWeight: "500", color: COLORS[label].text }}>{result.all_scores[label]}%</span>
                </div>
                <div style={{ height: "6px", background: "#f0f0ec", borderRadius: "3px", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${result.all_scores[label]}%`, background: COLORS[label].bar, borderRadius: "3px", transition: "width 0.5s ease" }}/>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}