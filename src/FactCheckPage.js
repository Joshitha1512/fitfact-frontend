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

  const handleCheck = () => {
    let analysis = {
      verdict: "⚡ Analysis coming soon...",
      explanation: "",
      sources: [],
    };

    if (claim.toLowerCase().includes("sit")) {
      analysis = {
        verdict: "❌ Myth",
        explanation:
          "Spot reduction is not possible. Sit-ups strengthen abdominal muscles but do not specifically burn belly fat.",
        sources: [
          "https://www.ncbi.nlm.nih.gov/pubmed/21813923",
          "https://www.healthline.com/health/spot-reduction-myth",
        ],
      };
    } else if (claim.toLowerCase().includes("creatine")) {
      analysis = {
        verdict: "❌ Myth",
        explanation:
          "Creatine is safe for healthy individuals at recommended doses.",
        sources: [
          "https://jissn.biomedcentral.com/articles/10.1186/1550-2783-14-18",
          "https://examine.com/supplements/creatine/",
        ],
      };
    } else if (claim.toLowerCase().includes("strength")) {
      analysis = {
        verdict: "✅ Fact",
        explanation:
          "Strength training builds lean muscle mass, which increases resting energy expenditure and boosts metabolism over time.",
        sources: [
          "https://pubmed.ncbi.nlm.nih.gov/23439426/",
          "https://www.cdc.gov/physicalactivity/basics/strength-training/index.htm",
        ],
      };
    } else if (claim.toLowerCase().includes("protein")) {
      analysis = {
        verdict: "❌ Myth",
        explanation:
          "Total daily protein intake matters more than exact timing post-workout.",
        sources: [
          "https://pubmed.ncbi.nlm.nih.gov/24299050/",
          "https://examine.com/nutrition/protein-timing/",
        ],
      };
    } else if (claim.toLowerCase().includes("cardio")) {
      analysis = {
        verdict: "❌ Myth",
        explanation:
          "Both cardio and strength training are effective for fat loss. Strength training preserves muscle mass.",
        sources: [
          "https://pubmed.ncbi.nlm.nih.gov/21131862/",
          "https://www.healthline.com/nutrition/weights-vs-cardio-fat-loss",
        ],
      };
    }

    setResult({ ...analysis, claim });
  };

  const resetCheck = () => {
    setResult(null);
    setClaim("");
  };

  return (
    <div className="fact-page">
      {/* Header */}
      <header className="fact-header">
        <button className="back-btn" onClick={() => window.history.back()}>
          ← Back
        </button>
        <h2 className="fact-title">FitFact AI Fact Checker</h2>
        <Link to="/" className="home-btn">
          Home
        </Link>
      </header>

      {/* Card */}
      <div className="fact-card">
        <p className="description">
          Get instant, science-backed answers to your fitness claims.  
          Try our example claims for a quick demo!
        </p>

        {/* Example claims */}
        <div className="example-claims">
          {examples.map((ex, idx) => (
            <span key={idx} onClick={() => setClaim(ex)} className="example-chip">
              {ex}
            </span>
          ))}
        </div>

        {/* Input */}
        <textarea
          className="claim-input"
          placeholder="Enter your fitness claim here..."
          value={claim}
          onChange={(e) => setClaim(e.target.value)}
        />
        <button className="check-btn" onClick={handleCheck}>
          Check this Claim →
        </button>

        {/* Result */}
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="result-card"
          >
            <div
              className={`verdict ${
                result.verdict.includes("Fact")
                  ? "fact"
                  : result.verdict.includes("Myth")
                  ? "myth"
                  : "pending"
              }`}
            >
              {result.verdict}
            </div>
            <div className="claim-title">{result.claim}</div>
            <div className="analysis">{result.explanation}</div>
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
