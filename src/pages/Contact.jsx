
import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  }

  return (
    <main className="content-page">
      <section className="content-card contact-card">
        <p className="eyebrow">GET IN TOUCH</p>
        <h1>Contact Us</h1>

        <p>
          Have questions or suggestions? Send us a message.
        </p>

        <form onSubmit={handleSubmit} className="contact-form">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your name"
            required
          />

          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            required
          />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            placeholder="Write your message..."
            required
          />

          <button type="submit">Send Message</button>
        </form>

        {submitted && (
          <p className="success">
            Thank you! Your message has been submitted.
          </p>
        )}
      </section>
    </main>
  );
}
