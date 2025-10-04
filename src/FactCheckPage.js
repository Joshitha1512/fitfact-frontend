import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "./styles/FactCheckPage.css";

export default function FactCheckPage() {
  const [claim, setClaim] = useState("");
  const [result, setResult] = useState(null);

  const examples = [
    "100 sit-ups burn belly fat",
    "Creatine damages kidneys",
    "Strength training boosts metabolism",
    "Eating protein immediately after workout is crucial",
    "Cardio is better than weights for fat loss",
  ];

  const backendURL = process.env.REACT_APP_BACKEND_URL || "https://fitfact-backend.onrender.com";

  const handleCheck = async () => {
    if (!claim) return;

    try {
      const response = await fetch(`${backendURL}/verify_claim`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ claim }),
      });

      if (!response.ok) throw new Error("Failed to fetch");

      const data = await response.json();
      setResult({ claim, ...data });
    } catch (error) {
      setResult({
        claim,
        verdict: "Error",
        explanation: "Failed to fetch data from backend.",
        sources: [],
      });
    }
  };

  const resetCheck = () => {
    setClaim("");
    setResult(null);
  };

  return (
    <div className="fact-page">
      <header className="fact-header">
        <button className="back-btn" onClick={() => window.history.back()}>
          ← Back
        </button>
        <h2 className="fact-title">FitFact AI Fact Checker</h2>
        <Link to="/" className="home-btn">
          Home
        </Link>
      </header>

      <div className="fact-card">
        <p className="description">
          Get instant, science-backed answers to your fitness claims. Try our example claims for a quick demo!
        </p>

        <div className="example-claims">
          {examples.map((ex, idx) => (
            <span key={idx} onClick={() => setClaim(ex)} className="example-chip">
              {ex}
            </span>
          ))}
        </div>

        <textarea
          className="claim-input"
          placeholder="Enter your fitness claim here..."
          value={claim}
          onChange={(e) => setClaim(e.target.value)}
        />

        <button className="check-btn" onClick={handleCheck}>
          Check this Claim →
        </button>

        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="result-card"
          >
            <div
              className={`verdict ${
                result.verdict === "Fact"
                  ? "fact"
                  : result.verdict === "False"
                  ? "myth"
                  : result.verdict === "Error"
                  ? "error"
                  : "pending"
              }`}
            >
              {result.verdict}
            </div>
            <div className="claim-title">{result.claim}</div>
            <div className="analysis">{result.explanation}</div>
            {result.sources && result.sources.length > 0 && (
              <div className="sources">
                <strong>Trusted Sources:</strong>
                <ul>
                  {result.sources.map((src, idx) => (
                    <li key={idx}>
                      <a href={src} target="_blank" rel="noopener noreferrer">
                        {src}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card-actions">
              <button onClick={resetCheck} className="secondary-btn">
                Check Another Claim
              </button>
              <Link to="/" className="primary-btn">
                Back to Home →
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
