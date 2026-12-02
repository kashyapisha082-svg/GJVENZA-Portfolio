
import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <section className="contact-page" id="contact">
      <div className="section-label">GET IN TOUCH</div>

      <h1>
        Let's Build Something
        <span> Great Together.</span>
      </h1>

      <p>
        Have a project or an idea? We'd love to hear from you.
        Let's connect and explore new possibilities.
      </p>

      <div className="contact-container">

        <div className="contact-info">
          <h2>Let's Connect</h2>
          <p>Reach out to us and let's start a conversation.</p>

          <div className="contact-item">
            <span>✉</span>
            <div>
              <h3>Email</h3>
              <p>Contact through our official email</p>
            </div>
          </div>

          <div className="contact-item">
            <span>◎</span>
            <div>
              <h3>Website</h3>
              <p>www.gjvenza.com</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Tell us about your project..."
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Send Message ↗
          </button>

          {submitted && (
            <p className="form-success" role="status">
              Thank you! Your form has been submitted successfully.
            </p>
          )}

        </form>
      </div>
    </section>
  );
}

export default Contact;
