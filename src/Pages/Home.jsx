
import React from "react";

function Home() {
  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-tag">
            <span className="live-dot"></span>
            INNOVATION · TECHNOLOGY · GROWTH
          </div>

          <h1>
            Transforming Ideas
            <br />
            Into <span>Digital Reality.</span>
          </h1>

          <p>
            We help businesses move forward with innovative technology,
            creative digital solutions and powerful experiences.
          </p>

          <div className="hero-buttons">
            <a href="#services" className="primary-btn">
              Explore Our Services ↗
            </a>

            <a href="#about" className="secondary-btn">
              Discover More
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <h3>01</h3>
              <p>Innovation First</p>
            </div>

            <div>
              <h3>02</h3>
              <p>Smart Solutions</p>
            </div>

            <div>
              <h3>03</h3>
              <p>Future Focused</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="visual-center">
            <div className="visual-logo">GJ</div>
            <h2>GJVENZA</h2>
            <p>TECHNOLOGIES</p>
          </div>

          <div className="floating-card card-one">
            <span>✦</span> Innovation
          </div>

          <div className="floating-card card-two">
            <span>◈</span> Technology
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
