import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "../src/components/Home.jsx";
import About from "../src/components/about.jsx";
import Contact from "../src/components/contact.jsx";
import "./App.css";

function App() {
  return (
    <div>
      <nav className="navbar">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>

        </ul>
      </nav>

      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />

        </Routes>
      </div>
    </div>
  );
}

export default App;
