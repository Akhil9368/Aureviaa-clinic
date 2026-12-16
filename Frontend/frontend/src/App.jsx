
import React, { useState } from "react";

import {
  ArrowRight,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";

import "./App.css";

// Components
import Header from "./components/Hearder";
import Hero from "./components/Hero";
import About from "./components/About";
import WhyChooseUs from "./components/WhyChooseUs";
import PatientFeedback from "./components/PatientFeedback";
import Location from "./components/Location";
import AppointmentModal from "./components/AppointmentModal";
// Images
import hairImage from "./assets/hairgfc.png";
import kidneyImage from "./assets/kidney.png";
import WomenImage from "./assets/women.png";
import HoempathImage from "./assets/homeopathy.png";

// Google Apps Script Web App URL
const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyQltr8dVvscH6EanelBC61jqKEu2F6j4UmvTriL3GfqgnJ2nsvp8S6EHAUxwfgb7Z-/exec";

// Treatment options
const treatments = [
  {
    title: "GFC · PRP · Exosomes",
    description: "Advanced hair & regenerative care",
    image: hairImage,
  },
  {
    title: "General Physician",
    description: "Complete health consultation",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "Kidney Care",
    description: "Guidance for kidney health",
    image: kidneyImage,
  },
  {
    title: "Women's Healthcare",
    description: "Comprehensive care at every stage",
    image: WomenImage,
  },
  {
    title: "Homeopathy",
    description: "Individualized homeopathic care",
    image: HoempathImage,
  },
];

// Footer Brand
function Brand({ footer = false }) {
  return (
    <a
      className={`brand ${footer ? "brand-footer" : ""}`}
      href="#home"
      aria-label="AUREVIAA Clinic home"
    >
      <span>
        <strong>AUREVIAA</strong>
        <small>ADVANCE MULTI-SPECIALITY CLINIC</small>
      </span>
    </a>
  );
}

export default function App() {
  // Query form state
  const [queryForm, setQueryForm] = useState({
    name: "",
    phone: "",
    service: "",
    query: "",
  });
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);

const openAppointment = () => setIsAppointmentOpen(true);
const closeAppointment = () => setIsAppointmentOpen(false);

  const [queryLoading, setQueryLoading] = useState(false);
  const [queryMessage, setQueryMessage] = useState("");
  const [queryStatus, setQueryStatus] = useState("");

  // WhatsApp link
  const whatsapp =
    "https://wa.me/919205117741?text=Hello%20AUREVIAA%20Clinic%2C%20I%20would%20like%20to%20book%20an%20appointment.";

  // Handle query input changes
  const handleQueryChange = (e) => {
    const { name, value } = e.target;

    setQueryForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit query to Google Sheets
  const handleQuerySubmit = async (e) => {
    e.preventDefault();

    if (!/^\+?[0-9\s-]{10,16}$/.test(queryForm.phone.trim())) {
      setQueryStatus("error");
      setQueryMessage("Please enter a valid phone number.");
      return;
    }

    setQueryLoading(true);
    setQueryMessage("");
    setQueryStatus("");

    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({
          type: "query",
          ...queryForm,
        }),
      });

      // no-cors cannot confirm Google's server response.
      setQueryStatus("success");
      setQueryMessage(
        "Your request has been sent. Our team will contact you soon."
      );

      setQueryForm({
        name: "",
        phone: "",
        service: "",
        query: "",
      });
    } catch (error) {
      console.error("Query submission error:", error);

      setQueryStatus("error");
      setQueryMessage(
        "Unable to send your query. Please try again or call our clinic."
      );
    } finally {
      setQueryLoading(false);
    }
  };

  return (
    <div className="aureviaa">

      {/* 1. NAVBAR */}
      <Header />

      {/* 2. HERO */}
      <header>
        <Hero onBookAppointment={openAppointment} />
      </header>

      <main>

        {/* 3. OUR TREATMENTS */}
        <section
          className="treatments section"
          id="treatments"
        >
          <div className="section-title">
            <i />

            <div>
              <h2>Our Treatments</h2>
              <p>Specialized Care for Your Unique Needs</p>
            </div>

            <i />
          </div>

          <div className="treatment-grid">
            {treatments.map((item) => (
              <article
                className="treatment-card"
                key={item.title}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />

                <div className="treatment-info">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <a
                    href="#contact"
                    aria-label={`Enquire about ${item.title}`}
                  >
                    <ArrowRight size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

       <About />
       <WhyChooseUs onBookAppointment={openAppointment} />
       <PatientFeedback />

        {/* 7. CONTACT AND QUERY */}
        <section
          className="contact section"
          id="contact"
        >
          <div className="contact-info">

            <div className="eyebrow">
              GET IN TOUCH
            </div>

            <h2>
              We're Here to Answer Your Questions.
            </h2>

            <p>
              Have questions about our treatments or services?
              Send us your query and our team will get in touch
              with you shortly.
            </p>

            <div className="contact-row">
              <Phone />

              <span>
                <small>CALL US</small>
                +91 9205117741
              </span>
            </div>

            <div className="contact-row">
              <MapPin />

              <span>
                <small>VISIT US</small>
                729/B Aureviaa Clinic, Near Pixel Diagnostic,
                Sector 14, Gurugram
              </span>
            </div>

            <div className="contact-row">
              <Mail />

              <span>
                <small>EMAIL</small>
                Aureviaahealthcenter@gmail.com
              </span>
            </div>

          </div>

          {/* QUERY FORM */}
          <form
            className="contact-form"
            onSubmit={handleQuerySubmit}
          >
            <h3>Submit Your Query</h3>

            <p className="contact-form-description">
              Tell us what you need help with. Our team
              will reach out to you.
            </p>

            <label>
              Full Name

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={queryForm.name}
                onChange={handleQueryChange}
                required
              />
            </label>

            <label>
              Phone Number

              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={queryForm.phone}
                onChange={handleQueryChange}
                required
              />
            </label>

            <label>
              Interested Service

              <select
                name="service"
                value={queryForm.service}
                onChange={handleQueryChange}
                required
              >
                <option value="" disabled>
                  Select a treatment
                </option>

                {treatments.map((t) => (
                  <option
                    key={t.title}
                    value={t.title}
                  >
                    {t.title}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Your Query

              <textarea
                name="query"
                placeholder="Tell us how we can help you..."
                rows="4"
                value={queryForm.query}
                onChange={handleQueryChange}
                required
              />
            </label>

            {queryMessage && (
              <p
                className={`query-feedback ${queryStatus}`}
                role="status"
              >
                {queryMessage}
              </p>
            )}

            <button
              className="btn btn-green"
              type="submit"
              disabled={queryLoading}
            >
              {queryLoading
                ? "Submitting..."
                : "Submit Your Query"}

              <ArrowRight size={16} />
            </button>

            <small className="contact-form-note">
              Your contact information will only be used
              to respond to your enquiry.
            </small>
          </form>
        </section>

      </main>

      {/* 8. GOOGLE MAP */}
      <Location />

      {/* 9. FOOTER */}
      <footer className="footer">

        <div className="footer-main">

          <div>
            <Brand footer />
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>

            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#treatments">Our Treatments</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#contact">Contact Us</a>
          </div>

          <div className="footer-links">
            <h3>Contact Us</h3>

            <a href="tel:+919205117741">
              +91 9205117741
            </a>

            <a href="#contact">
              729/B Aureviaa Clinic, Sector 14, Gurugram
            </a>

            <a href="mailto:aureviaahealthcenter@gmail.com">
              aureviaahealthcenter@gmail.com
            </a>
          </div>

          <div className="footer-links">
            <h3>Follow Us</h3>

            <div className="socials">
              <a href="#contact">f</a>
              <a href="#contact">◎</a>
              <a href="#contact">▶</a>
              <a href="#contact">in</a>
            </div>
          </div>

        </div>

        <div className="footer-bottom">

          <span>
            © {new Date().getFullYear()} AUREVIAA Clinic.
            All Rights Reserved.
          </span>

          <span>
            Designed with care for your health.
          </span>

        </div>

      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        className="whatsapp"
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp AUREVIAA Clinic"
      >
        <Phone size={20} />
      </a>


<AppointmentModal
  isOpen={isAppointmentOpen}
  onClose={closeAppointment}
/>
    </div>

    
    
  );
}
