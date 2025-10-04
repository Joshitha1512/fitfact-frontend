import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./HomePage";
import FactCheckPage from "./FactCheckPage";
import "./App.css"; // keep your app styling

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
