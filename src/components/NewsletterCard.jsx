import { useState } from "react";

export default function NewsletterCard() {
  const [email, setEmail] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!email) return;
    alert("Subscribed successfully.");
    setEmail("");
  }

  return (
    <section className="section-gap-sm">
      <div className="container">
        <div className="newsletter-box" data-aos="fade-up">
          <div>
            <h2>Subscribe to Our Enterprise Newsletter</h2>
            <p>Get monthly insights, technology updates, and digital transformation playbooks.</p>
          </div>
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter business email"
            />
            <button type="submit" className="btn btn-brand">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
