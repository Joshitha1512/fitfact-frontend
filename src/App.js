// import React from "react";
// import Hero from "./components/Hero";
// import FactChecker from "./components/FactChecker";
// import About from "./components/About";
// import Footer from "./components/Footer";
// import "./App.css";

// function App() {
//   return (
//     <div className="App">
//       <Hero />
//       <FactChecker />
//       <About />
//       <Footer />
//     </div>
//   );
// }

// export default App;

import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import HomePage from "./HomePage";
import FactCheckPage from "./FactCheckPage";
import reactrouterdom from "react-router-dom";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/fact-check" element={<FactCheckPage />} />
      </Routes>
    </Router>
  );
}

export default App;
