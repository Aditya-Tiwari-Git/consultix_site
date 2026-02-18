import { useState } from "react";
import PageHero from "../components/PageHero";
import SectionHeader from "../components/SectionHeader";
import { careerOpenings } from "../data/siteData";

export default function CareersPage() {
  const [formData, setFormData] = useState({ name: "", email: "", role: "", message: "" });

  function onChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function onSubmit(event) {
    event.preventDefault();
    alert("Application submitted. Our hiring team will contact you soon.");
    setFormData({ name: "", email: "", role: "", message: "" });
  }

  return (
    <>
      <PageHero
        badge="Career Page"
        title="Build the Future with Consultix"
        text="Join a team that solves enterprise technology challenges with purpose, precision, and innovation."
      />

      <section className="section-gap">
        <div className="container">
          <SectionHeader title="Open Positions" subtitle="Explore opportunities across consulting, engineering, and operations." />
          <div className="cards-grid cols-2">
            {careerOpenings.map((job) => (
              <article className="card" key={job.title} data-aos="fade-up">
                <p className="meta">
                  {job.location} | {job.type}
                </p>
                <h3>{job.title}</h3>
                <p>{job.summary}</p>
                <p>
                  <strong>Skills:</strong> {job.skills.join(", ")}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-gap muted-bg">
        <div className="container split two-col">
          <div data-aos="fade-up">
            <SectionHeader title="Application Form" />
            <form className="form-card" onSubmit={onSubmit}>
              <label>
                Full Name
                <input name="name" value={formData.name} onChange={onChange} required />
              </label>
              <label>
                Email
                <input name="email" type="email" value={formData.email} onChange={onChange} required />
              </label>
              <label>
                Role Interested In
                <input name="role" value={formData.role} onChange={onChange} required />
              </label>
              <label>
                Message
                <textarea name="message" rows="4" value={formData.message} onChange={onChange} required></textarea>
              </label>
              <button type="submit" className="btn btn-brand">
                Submit Application
              </button>
            </form>
          </div>

          <article className="card" data-aos="fade-up" data-aos-delay="120">
            <h3>Employee Value Proposition</h3>
            <p>
              At Consultix, you work with enterprise clients, modern cloud platforms, and cross-functional teams to
              create measurable business impact.
            </p>
            <ul>
              <li>Hybrid work flexibility</li>
              <li>Certification sponsorships</li>
              <li>Annual performance bonus</li>
              <li>Global client exposure</li>
            </ul>
          </article>
        </div>
      </section>
    </>
  );
}
