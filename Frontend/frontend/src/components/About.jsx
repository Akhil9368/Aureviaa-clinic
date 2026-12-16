
import React from "react";
import {
  CheckCircle2,
  ArrowRight,
  Leaf,
  Flower2,
  Heart,
  Users,
} from "lucide-react";

import "./About.css";

import clinic from "../assets/clinic.png";


const reasons = [
  { icon: <Flower2 />, title: "Expert Homeopathic", sub: "Consultation" },
  { icon: <Leaf />, title: "Advanced Treatment", sub: "Options" },
  { icon: <Heart />, title: "Patient-Centric", sub: "Approach" },
  { icon: <Users />, title: "Trusted by", sub: "Families" },
];

export default function About() {
  return (
    <div className="about-wrapper">

      {/* ABOUT SECTION */}
      <section className="about section" id="about">

        <div className="about-photo">
          <img src={clinic} alt="Aureviaa Clinic" loading="lazy" />
        </div>

        <div className="about-copy">
          <div className="eyebrow">
            ABOUT AUREVIAA CLINIC <i />
          </div>

          <h2>
            Advanced Care.
            <br />
            Focused on You.
          </h2>

          <p>
            At AUREVIAA Clinic, we believe in listening to your concerns
            and helping you understand your care options. Our team aims
            to provide thoughtful consultations and clear guidance for
            every patient.
          </p>

          <ul>
            <li><CheckCircle2 /> Personalized consultation plans</li>
            <li><CheckCircle2 /> Clear and informed care guidance</li>
            <li><CheckCircle2 /> Compassionate patient support</li>
          </ul>

          <a className="btn btn-green" href="#contact">
            Know More <ArrowRight size={16} />
          </a>
        </div>

        <aside className="quote-panel">
          <Leaf />
          <p>
            Health is not just the absence of disease, but a state
            of complete well-being.
          </p>
          <span>— AUREVIAA CLINIC</span>
        </aside>

      </section>

      {/* WHY CHOOSE SECTION - OUTSIDE ABOUT GRID
      <section className="why" id="care">

        <div className="why-content">
          <h2>Why Choose AUREVIAA?</h2>

          <div className="reason-grid">
            {reasons.map((reason) => (
              <div className="reason" key={reason.title}>
                <span>{reason.icon}</span>
                <p>
                  {reason.title}
                  <br />
                  {reason.sub}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="clinic-photo">
          <img
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=85"
            alt="Modern clinic interior"
            loading="lazy"
          />
        </div>

      </section> */}

    </div>
  );
}
