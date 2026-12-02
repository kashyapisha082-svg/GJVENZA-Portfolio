
import React from "react";

function WhyChooseUs() {
  const reasons = [
    {
      number: "01",
      icon: "✦",
      title: "Innovation & Creativity",
      description:
        "We bring fresh ideas and creative thinking to every technology challenge."
    },
    {
      number: "02",
      icon: "◎",
      title: "Customer Focused",
      description:
        "We aim to understand business needs and create solutions around them."
    },
    {
      number: "03",
      icon: "◈",
      title: "Quality Solutions",
      description:
        "We focus on building reliable, practical and user-friendly digital experiences."
    },
    {
      number: "04",
      icon: "↗",
      title: "Continuous Growth",
      description:
        "We believe in learning, improving and adapting to changing technology."
    }
  ];

  return (
    <section className="why-section" id="why-us">
      <div className="section-label">WHY GJVENZA</div>

      <h2>
        Why Choose <span>Us?</span>
      </h2>

      <p className="why-intro">
        We combine creativity, technology and thoughtful solutions
        to help businesses move forward.
      </p>

      <div className="why-grid">
        {reasons.map((reason) => (
          <div className="why-card" key={reason.number}>
            <div className="why-card-top">
              <span>{reason.number}</span>
              <span className="why-icon">{reason.icon}</span>
            </div>

            <h3>{reason.title}</h3>
            <p>{reason.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;
