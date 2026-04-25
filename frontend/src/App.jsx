import { useState } from "react";
import { predictImage } from "./api";
import "./App.css";

function App() {
  const [file, setFile] = useState(null);
  const [prediction, setPrediction] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setPrediction("");
    setError("");
  };

  const handlePredict = async () => {
    if (!file) {
      setError("Please select an image first.");
      return;
    }

    setLoading(true);
    setError("");
    setPrediction("");

    try {
      const result = await predictImage(file);
      setPrediction(result.prediction);
    } catch (err) {
      console.error("Prediction failed:", err);
      setError("Failed to get prediction. Ensure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h1>AI Image Detector</h1>
      <div className="upload-section">
        <input type="file" onChange={handleFileChange} accept="image/*" disabled={loading} />
        <button onClick={handlePredict} disabled={loading || !file}>
          {loading ? "Predicting..." : "Predict"}
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}
      
      {prediction && (
        <div className="result-section">
          <h2>Prediction: <span className={prediction === "fake" ? "fake-text" : "real-text"}>{prediction.toUpperCase()}</span></h2>
        </div>
      )}
    </div>
  );
}

export default App;