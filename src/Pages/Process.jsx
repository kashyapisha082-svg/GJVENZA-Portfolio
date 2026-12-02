
import React from "react";

function Process() {
  const steps = [
    {
      number: "01",
      title: "Understand Requirements",
      description:
        "We begin by understanding your goals, ideas and business requirements.",
      icon: "◎"
    },
    {
      number: "02",
      title: "Planning & Strategy",
      description:
        "We create a clear plan and choose the right technology for the project.",
      icon: "⌘"
    },
    {
      number: "03",
      title: "Design & Development",
      description:
        "We turn ideas into practical digital solutions through design and development.",
      icon: "✦"
    },
    {
      number: "04",
      title: "Testing & Delivery",
      description:
        "We review the final solution and prepare it for delivery.",
      icon: "✓"
    }
  ];

  return (
    <section className="process-section" id="process">
      <div className="section-label">HOW WE WORK</div>

      <h2>
        Our Working <span>Process.</span>
      </h2>

      <p className="process-intro">
        A thoughtful approach to turning ideas into meaningful digital solutions.
      </p>

      <div className="process-grid">
        {steps.map((step) => (
          <div className="process-card" key={step.number}>
            <div className="process-top">
              <span>{step.number}</span>
              <span className="process-icon">{step.icon}</span>
            </div>

            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Process;
