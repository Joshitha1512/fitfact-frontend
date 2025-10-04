import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "./styles/HomePage.css";


export default function HomePage() {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-box">
        <h1>FitFact</h1>
        <p>
          Stop falling for fitness myths! Get instant, science-backed answers
          to your biggest questions about exercise, nutrition and supplements.
        </p>

        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <Link to="/fact-check" className="start-btn">
            Start Fact Checking →
          </Link>
        </motion.div>

        <p className="subnote">No signup required · Instant results</p>
      </section>

      {/* Why Trust Section */}
      <section className="section">
        <h2>Why trust our fact-checker?</h2>
        <div className="benefits-box">
          {[
            {
              title: "AI-Powered Analysis",
              desc: "Smart AI evaluates your claim instantly.",
            },
            {
              title: "Science-Backed",
              desc: "We use verified scientific sources only.",
            },
            {
              title: "Instant Results",
              desc: "No waiting—get clarity in seconds.",
            },
          ].map((item, idx) => (
            <div key={idx} className="benefit">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* See it in Action */}
      <section className="section">
        <h2>See it in action</h2>
        <p className="section-sub">Real fact checks with scientific explanations:</p>
  <div className="myth-fact-box">
          {[
            {
              myth: "100 sit ups burn belly fat",
              fact: "Spot reduction is a myth. Sit-ups strengthen muscles but don’t burn fat specifically from the belly.",
            },
            {
              myth: "Creatine damages kidneys",
              fact: "Creatine is safe for healthy individuals when taken in recommended doses, supported by decades of research.",
            },
            {
              myth: "Strength training boosts metabolism",
              fact: "True! Strength training builds muscle, which increases resting metabolic rate.",
            },
          ].map((item, idx) => (
            <motion.div key={idx} whileHover={{ scale: 1.05 }} className="myth-card">
              <p>❌ Myth: {item.myth}</p>
              <p>✅ Fact: {item.fact}</p>
            </motion.div>
          ))}
        </div>
        <div>
          <Link to="/fact-check" className="try-btn">
            Try your own claim →
          </Link>
        </div>
      </section>

      {/* Final CTA */}
      <section className="footer-cta">
        <h2>Ready to separate fact from fiction?</h2>
        <p>
          Join thousands who've already discovered the truth about fitness myths.
          Get science-backed answers in seconds.
        </p>
        <Link to="/fact-check" className="footer-cta-btn">
          Start Fact-Checking Now →
        </Link>
      </section>
    </div>
  );
}
