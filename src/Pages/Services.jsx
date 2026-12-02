
import React from "react";

function Services() {
  const services = [
    {
      number: "01",
      icon: "⌘",
      title: "Web Development",
      description:
        "Building modern, responsive and user-friendly websites for digital growth."
    },
    {
      number: "02",
      icon: "✧",
      title: "Digital Solutions",
      description:
        "Creating innovative digital experiences to solve business challenges."
    },
    {
      number: "03",
      icon: "◈",
      title: "Software Development",
      description:
        "Developing smart software solutions designed around business requirements."
    },
    {
      number: "04",
      icon: "◎",
      title: "UI/UX Design",
      description:
        "Designing clean, engaging and intuitive digital interfaces."
    },
    {
      number: "05",
      icon: "⌘",
      title: "Data Analytics",
      description:
        "Turning business data into meaningful insights and better decisions."
    },
    {
      number: "06",
      icon: "✦",
      title: "IT Consulting",
      description:
        "Helping businesses explore technology opportunities and strategies."
    }
  ];

  return (
    <section className="services-page" id="services">
      <div className="section-label">OUR EXPERTISE</div>

      <h1>
        Solutions For A <span>Digital Future.</span>
      </h1>

      <p className="services-intro">
        We combine technology, creativity and innovation
        to create solutions that make a difference.
      </p>

      <div className="services-grid">
        {services.map((service) => (
          <div className="service-card" key={service.number}>
            <span className="service-number">{service.number}</span>
            <div className="service-icon">{service.icon}</div>
            <h2>{service.title}</h2>
            <p>{service.description}</p>
            <a href="#contact">Learn More ↗</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
