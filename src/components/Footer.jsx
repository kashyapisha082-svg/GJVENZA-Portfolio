
import React from "react";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-content">
        <div>
          <h2>GJ<span>VENZA</span></h2>
          <p>Building digital experiences that move businesses forward.</p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
        </div>

        <div>
          <h3>Connect With Us</h3>
          <p>Let's create something amazing together.</p>
          <a href="#contact">Get in Touch ↗</a>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} GJVENZA Technologies. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
