
import React, { useState, useEffect } from "react";
import { Star, Quote, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import "./PatientFeedback.css";

const reviews = [
  {
    name: "Rohit Sharma",
    treatment: "Hair Restoration",
    initials: "RS",
    color: "avatar-green",
    review:
      "The consultation was informative and the team took time to understand my concerns. The overall experience was comfortable and professional."
  },
  {
    name: "Neha Gupta",
    treatment: "General Consultation",
    initials: "NG",
    color: "avatar-gold",
    review:
      "I appreciated the time taken to explain my health concerns and discuss the available care options. A welcoming clinic experience."
  },
  {
    name: "Priya Mehta",
    treatment: "Women's Healthcare",
    initials: "PM",
    color: "avatar-rose",
    review:
      "The staff was courteous and the consultation process was smooth. I felt comfortable discussing my concerns."
  },
  {
    name: "Surya Kumar Mehta",
    treatment: "Hair Restoration",
    initials: "SM",
    color: "avatar-green",
    review:
      "I was suffering from hair fall for a long time. The treatment was effective and I saw noticeable results after 2 GFC treatments."
  }
];

function PatientFeedback() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);

  useEffect(() => {
    const updateCards = () => {
      if (window.innerWidth <= 600) {
        setVisibleCards(1);
      } else if (window.innerWidth <= 950) {
        setVisibleCards(2);
      } else {
        setVisibleCards(3);
      }
    };

    updateCards();
    window.addEventListener("resize", updateCards);

    return () => window.removeEventListener("resize", updateCards);
  }, []);

  const maxIndex = Math.max(0, reviews.length - visibleCards);

  const nextSlide = () => {
    setCurrentIndex((prev) => prev >= maxIndex ? 0 : prev + 1);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => prev <= 0 ? maxIndex : prev - 1);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => prev >= maxIndex ? 0 : prev + 1);
    }, 5000);

    return () => clearInterval(timer);
  }, [maxIndex]);

  return (
    <section className="feedback-section" id="testimonials">

      <div className="feedback-container">

        {/* HEADING */}
        <div className="feedback-heading">
          <span>WORDS THAT MATTER</span>
          <h2>What Our Patients Say</h2>
          <p>
            Every patient experience matters.
            Discover what people share about their
            experience at AUREVIAA.
          </p>
        </div>

        {/* SLIDER */}
        <div className="feedback-slider">

          <div className="feedback-viewport">
            <div
              className="feedback-track"
              style={{
                transform: `translateX(calc(${currentIndex} * -1 * (100% / ${visibleCards})))`,
                "--visible-cards": visibleCards
              }}
            >

              {reviews.map((review, index) => (
                <div className="feedback-slide" key={index}>

                  <div className="feedback-card">

                    <div className="feedback-card-header">
                      <div className="quote-icon">
                        <Quote size={29} />
                      </div>

                      <span className="feedback-number">
                        0{index + 1}
                      </span>
                    </div>

                    <div className="feedback-stars">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={16}
                          fill="#C39A43"
                          color="#C39A43"
                        />
                      ))}
                    </div>

                    <p className="feedback-review">
                      "{review.review}"
                    </p>

                    <div className="feedback-divider"></div>

                    <div className="feedback-patient">

                      <div className={`patient-avatar ${review.color}`}>
                        {review.initials}
                      </div>

                      <div className="patient-info">
                        <h4>{review.name}</h4>
                        <span>{review.treatment}</span>
                      </div>

                      <div className="patient-arrow">
                        <ArrowRight size={18} />
                      </div>

                    </div>

                  </div>
                </div>
              ))}

            </div>
          </div>

          {/* SLIDER CONTROLS */}
          <div className="feedback-controls">

            <button
              className="slider-arrow"
              onClick={prevSlide}
              aria-label="Previous reviews"
            >
              <ChevronLeft size={21} />
            </button>

            <div className="feedback-dots">
              {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                <button
                  key={index}
                  className={`feedback-dot ${currentIndex === index ? "active" : ""}`}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <button
              className="slider-arrow"
              onClick={nextSlide}
              aria-label="Next reviews"
            >
              <ChevronRight size={21} />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default PatientFeedback;
