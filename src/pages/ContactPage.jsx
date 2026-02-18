import { useState } from "react";
import PageHero from "../components/PageHero";
import SectionHeader from "../components/SectionHeader";
import { submitContact } from "../utils/api";

const initialState = {
  name: "",
  email: "",
  company: "",
  phone: "",
  message: ""
};

export default function ContactPage() {
  const [formData, setFormData] = useState(initialState);
  const [loading, setLoading] = useState(false);

  function onChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    setLoading(true);

    try {
      const payload = {
        source: "contact-page",
        createdAt: new Date().toISOString(),
        ...formData
      };

      const result = await submitContact(payload);
      if (!result.ok) {
        throw new Error("Request failed");
      }

      alert(result.mode === "api" ? "Inquiry submitted successfully." : "Inquiry captured locally. Configure VITE_CONTACT_API_URL for API delivery.");
      setFormData(initialState);
    } catch (error) {
      alert("Unable to submit currently. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <PageHero
        badge="Contact"
        title="Talk to Our Experts"
        text="Share your goals and our consultants will respond with a tailored roadmap, timeline, and pricing model."
      />

      <section className="section-gap">
        <div className="container split two-col">
          <div data-aos="fade-up">
            <SectionHeader title="Contact Us" />
            <ul className="contact-list">
              <li>
                <i className="fa-solid fa-envelope"></i> consultixtech@gmail.com
              </li>
              <li>
                <i className="fa-solid fa-phone"></i> 1-800-TECH-HELP
              </li>
              <li>
                <i className="fa-solid fa-location-dot"></i> 123 Enterprise Avenue, Your City
              </li>
            </ul>
            <article className="card mini-card">
              <h3>Business Hours</h3>
              <p>Mon - Fri: 9:00 AM to 7:00 PM</p>
              <p>24x7 support available for enterprise plans.</p>
            </article>
          </div>

          <form className="form-card" onSubmit={onSubmit} data-aos="fade-up" data-aos-delay="120">
            <label>
              Name
              <input name="name" value={formData.name} onChange={onChange} required />
            </label>
            <label>
              Email
              <input name="email" type="email" value={formData.email} onChange={onChange} required />
            </label>
            <label>
              Company
              <input name="company" value={formData.company} onChange={onChange} required />
            </label>
            <label>
              Phone
              <input name="phone" value={formData.phone} onChange={onChange} />
            </label>
            <label>
              Message
              <textarea name="message" rows="5" value={formData.message} onChange={onChange} required></textarea>
            </label>
            <button type="submit" className="btn btn-brand" disabled={loading}>
              {loading ? "Submitting..." : "Submit Inquiry"}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
