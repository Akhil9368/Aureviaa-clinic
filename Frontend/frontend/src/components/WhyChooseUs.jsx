
import React from "react";
import {
  Layers,
  HeartHandshake,
  Microscope,
  ClipboardCheck,
  Sprout,
  UserRoundCheck,
  ArrowRight
} from "lucide-react";

import "./WhyChooseUs.css";

const features = [
  {
    number: "01",
    icon: Layers,
    title: "Multiple Services Under One Roof",
    description:
      "Explore general consultations, hair restoration, aesthetic services and wellness care at one clinic."
  },
  {
    number: "02",
    icon: HeartHandshake,
    title: "Care That Starts With Listening",
    description:
      "We take time to understand your concerns, medical history and individual healthcare needs."
  },
  {
    number: "03",
    icon: Microscope,
    title: "Personalized Treatment Approach",
    description:
      "Care options are discussed based on individual assessment and appropriate clinical evaluation."
  },
  {
    number: "04",
    icon: UserRoundCheck,
    title: "Compassion Beyond Consultation",
    description:
      "We value clear communication, patient comfort and appropriate follow-up throughout your care journey."
  },
  {
    number: "05",
    icon: ClipboardCheck,
    title: "Transparent Treatment Guidance",
    description:
      "Understand available options, benefits, limitations, risks and costs before making decisions."
  },
  {
    number: "06",
    icon: Sprout,
    title: "A Focus on Long-Term Wellness",
    description:
      "We encourage informed healthcare decisions, continuity of care and overall well-being."
  }
];

export default function WhyChooseUs() {
  return (
    <section className="why-section" id="why-us">

      <div className="why-container">

        {/* SECTION HEADING */}
        <div className="why-heading">
          <span className="section-eyebrow">
            THE AUREVIAA DIFFERENCE
          </span>

          <h2>Why Choose AUREVIAA?</h2>

          <p>
            Healthcare that puts your needs, comfort and
            well-being at the centre of every interaction.
          </p>
        </div>

        {/* FEATURE GRID */}
        <div className="why-grid">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div className="why-card" key={feature.number}>

                <div className="why-card-top">
                  <span className="why-number">
                    {feature.number}
                  </span>

                  <div className="why-icon">
                    <Icon size={25} strokeWidth={1.6} />
                  </div>
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <div className="why-card-line"></div>

              </div>
            );
          })}

        </div>

        {/* BOTTOM CTA */}
        <div className="why-cta">

          <div>
            <span>YOUR HEALTH. OUR COMMITMENT.</span>
            <h3>Begin Your Journey Towards Better Well-being.</h3>
            <p>
              Let's understand your healthcare needs and
              discuss the right next steps.
            </p>
          </div>

          <a href="#contact" className="why-cta-button">
            Submit a Query
            <ArrowRight size={18} />
          </a>

        </div>

      </div>
    </section>
  );
}
