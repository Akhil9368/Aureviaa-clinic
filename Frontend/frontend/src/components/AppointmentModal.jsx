
import React, { useState } from "react";
import {
  X,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";

import "./AppointmentModal.css";

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyQltr8dVvscH6EanelBC61jqKEu2F6j4UmvTriL3GfqgnJ2nsvp8S6EHAUxwfgb7Z-/exec";

const initialForm = {
  firstName: "",
  lastName: "",
  treatment: "",
  phone: "",
};

export default function AppointmentModal({ isOpen, onClose }) {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const phone = form.phone.trim();

    if (!/^\+?[0-9\s-]{10,16}$/.test(phone)) {
      setError("Please enter a valid phone number.");
      return;
    }

    setLoading(true);

    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({
          type: "appointment",
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          treatment: form.treatment,
          phone,
        }),
      });

      // no-cors does not allow us to verify
      // whether Google Sheets saved the data.
      setSuccess(true);
      setForm(initialForm);

    } catch (err) {
      console.error("Appointment submission error:", err);

      setError(
        "Unable to submit your appointment. Please try again or contact our clinic."
      );

    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (loading) return;

    setSuccess(false);
    setError("");
    setForm(initialForm);

    onClose();
  };

  return (
    <div
      className="appointment-overlay"
      onClick={handleClose}
    >
      <div
        className="appointment-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* CLOSE BUTTON */}
        <button
          type="button"
          className="appointment-close"
          onClick={handleClose}
          aria-label="Close appointment form"
          disabled={loading}
        >
          <X size={22} />
        </button>

        {!success ? (
          <>
            {/* HEADER */}
            <div className="appointment-header">
              <div className="appointment-icon">
                <CalendarDays size={25} />
              </div>

              <span>BOOK YOUR VISIT</span>

              <h2>Book an Appointment</h2>

              <p>
                Share your details and our team will
                contact you to coordinate your visit.
              </p>
            </div>

            {/* APPOINTMENT FORM */}
            <form onSubmit={handleSubmit}>
              <div className="appointment-row">
                <div className="appointment-field">
                  <label htmlFor="firstName">
                    First Name
                  </label>

                  <input
                    id="firstName"
                    type="text"
                    name="firstName"
                    placeholder="Enter first name"
                    value={form.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="appointment-field">
                  <label htmlFor="lastName">
                    Last Name
                  </label>

                  <input
                    id="lastName"
                    type="text"
                    name="lastName"
                    placeholder="Enter last name"
                    value={form.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="appointment-field">
                <label htmlFor="treatment">
                  Select Treatment
                </label>

                <select
                  id="treatment"
                  name="treatment"
                  value={form.treatment}
                  onChange={handleChange}
                  required
                >
                  <option value="">
                    Choose a treatment
                  </option>

                  <option value="GFC Treatment">
                    GFC Treatment
                  </option>

                  <option value="PRP Treatment">
                    PRP Treatment
                  </option>

                  <option value="Exosome Therapy">
                    Exosome Therapy
                  </option>

                  <option value="Hair Restoration">
                    Hair Restoration
                  </option>

                  <option value="General Physician">
                    General Physician
                  </option>

                  <option value="Kidney Care">
                    Kidney Care
                  </option>

                  <option value="Women's Treatment">
                    Women's Treatment
                  </option>

                  <option value="Homeopathy">
                    Homeopathy
                  </option>

                  <option value="Other">
                    Other
                  </option>
                </select>
              </div>

              <div className="appointment-field">
                <label htmlFor="phone">
                  Phone Number
                </label>

                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* ERROR MESSAGE */}
              {error && (
                <p
                  className="appointment-error"
                  role="alert"
                >
                  {error}
                </p>
              )}

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="appointment-submit"
                disabled={loading}
              >
                {loading
                  ? "Submitting..."
                  : "Submit Appointment"}
              </button>

              <p className="appointment-note">
                Your details will be used by our clinic team
                to contact you about your appointment.
              </p>
            </form>
          </>
        ) : (
          /* SUCCESS MESSAGE */
          <div className="appointment-success">
            <CheckCircle2 size={55} />

            <h2>Thank You!</h2>

            <p>
              Your appointment request has been received.
              Our team will contact you soon.
            </p>

            <button
              type="button"
              onClick={handleClose}
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
