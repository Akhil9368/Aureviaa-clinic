
import React, { useState } from "react";
import {
  CalendarDays,
  ArrowRight,
  ChevronDown,
  Menu,
  X
} from "lucide-react";

import "./Header.css";
import aureviaaLogo from "../assets/logo.jpeg";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="main-header">

      <a href="#home" className="brand-logo">
        <img
          src={aureviaaLogo}
          alt="AUREVIAA Clinic"
          className="header-logo"
        />
      </a>

      <button
        className="mobile-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <nav className={`navigation ${menuOpen ? "open" : ""}`}>
        <a href="#home" className="active" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>

        <a href="#treatments" onClick={() => setMenuOpen(false)}>
          Treatments <ChevronDown size={14} />
        </a>

        <a href="#care" onClick={() => setMenuOpen(false)}>Patient Care</a>
        <a href="#testimonials" onClick={() => setMenuOpen(false)}>Testimonials</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>

     
      </nav>
    </header>
  );
}
