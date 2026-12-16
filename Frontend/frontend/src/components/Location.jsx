
import React from "react";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import "./Location.css";

const Location = () => {
  // Replace this with your actual clinic address
  const clinicAddress = "729b, Aureviaa Advanced Multispeciality Clinic & Aesthetic Centre, sector 14, Haryana 122007";

  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    clinicAddress
  )}&output=embed`;

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    clinicAddress
  )}`;

  return (
    <section className="location-section" id="location">
      <div className="location-container">

        <div className="location-heading">
          <span className="location-subtitle">VISIT US</span>
          <h2>Find Us & Visit Our Clinic</h2>
          <p>
            Your journey towards better health starts here.
            Visit our clinic for personalized care and guidance.
          </p>
        </div>

        <div className="location-content">

          <div className="location-info">

            <div className="location-info-header">
              <span className="location-icon">
                <MapPin size={24} />
              </span>
              <div>
                <h3>Our Location</h3>
                <p>We would love to welcome you.</p>
              </div>
            </div>

            <div className="location-detail">
              <MapPin size={19} />
              <div>
                <h4>Clinic Address</h4>
                <p>{clinicAddress}</p>
              </div>
            </div>

            <div className="location-detail">
              <Phone size={19} />
              <div>
                <h4>Contact Us</h4>
                <p>+91 9205117741</p>
              </div>
            </div>

            <div className="location-detail">
              <Clock size={19} />
              <div>
                <h4>Working Hours</h4>
                <p>Monday – Saturday</p>
                <p>9:30 AM – 8:00 PM</p>
              </div>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="directions-btn"
            >
              <Navigation size={18} />
              Get Directions
            </a>

          </div>

          <div className="location-map">
            <iframe
              title="Aureviaa Clinic Location"
              src={mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Location;
