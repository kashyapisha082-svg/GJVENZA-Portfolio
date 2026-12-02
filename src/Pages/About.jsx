
import React from "react";

function About() {
  return (
    <section className="about-page" id="about">
      <div className="section-label">ABOUT GJVENZA</div>

      <h1>
        We Believe In The Power Of
        <span> Technology.</span>
      </h1>

      <p>
        GJVENZA Technologies is focused on bringing ideas to life
        through technology, creativity and innovation.
        Our goal is to create meaningful digital experiences
        that help businesses move forward.
      </p>

      <div className="about-cards">
        <div>
          <h2>01</h2>
          <h3>Our Mission</h3>
          <p>To deliver creative and meaningful technology solutions.</p>
        </div>

        <div>
          <h2>02</h2>
          <h3>Our Vision</h3>
          <p>To build a smarter and more connected digital future.</p>
        </div>

        <div>
          <h2>03</h2>
          <h3>Our Values</h3>
          <p>Innovation, quality, creativity and continuous growth.</p>
        </div>
      </div>
    </section>
  );
}

export default About;
