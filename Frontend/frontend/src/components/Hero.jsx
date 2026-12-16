
import React from "react";

import {
  CalendarDays,
  ArrowRight,
  Play,
  Users,
  Star,
  ShieldCheck
} from "lucide-react";

import "./Hero.css";
import heroRight from "../assets/hero2.png";

export default function Hero({ onBookAppointment }) {
  return (
    <section className="hero-section" id="home">
      <div className="hero-container">

        {/* HERO CONTENT */}
        <div className="hero-content">

          <div className="hero-eyebrow">
            HEAL <span>•</span> REGENERATE <span>•</span> LIVE BETTER
            <i />
          </div>

          <h1>AUREVIAA</h1>

          <h2>
            Advanced Homeopathic & Regenerative Care
            for a Healthier, Happier You
          </h2>

          <p className="hero-description">
            From holistic homeopathy to advanced regenerative
            treatments — your complete wellness partner
            under one roof.
          </p>

          {/* HERO BUTTONS */}
          <div className="hero-buttons">

            <button
              type="button"
              className="hero-primary-btn"
              onClick={onBookAppointment}
            >
              <CalendarDays size={20} />
              Book Appointment
              <ArrowRight size={20} />
            </button>

            <a
              href="#treatments"
              className="hero-secondary-btn"
            >
              <Play size={17} fill="currentColor" />
              Explore Treatments
            </a>

          </div>

          {/* HERO STATS */}
          <div className="hero-stats">

            <div className="hero-stat">
              <Users size={28} />

              <div>
                <strong>1000+</strong>
                <small>Happy Patients</small>
              </div>
            </div>

            <div className="hero-stat">
              <Star size={28} />

              <div>
                <strong>4.9/5</strong>
                <small>Client Rating</small>
              </div>
            </div>

            <div className="hero-stat">
              <ShieldCheck size={28} />

              <div>
                <strong>Trusted Care</strong>
                <small>Patient-first approach</small>
              </div>
            </div>

          </div>

        </div>

        {/* HERO IMAGE */}
        <div className="hero-visual">
          <img
            src={heroRight}
            alt="AUREVIAA wellness stones and botanical setting"
          />
        </div>

      </div>
    </section>
  );
}
