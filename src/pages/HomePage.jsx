import { Link } from "react-router-dom";
import SectionHeader from "../components/SectionHeader";
import PartnerSlider from "../components/PartnerSlider";
import TestimonialSlider from "../components/TestimonialSlider";
import {
  focusAreas,
  partners,
  team,
  testimonials,
  transformationSteps
} from "../data/siteData";

export default function HomePage() {
  return (
    <>
      <section className="hero section-gap">
        <div className="hero-orb orb-1"></div>
        <div className="hero-orb orb-2"></div>
        <div className="container hero-grid">
          <div data-aos="fade-right">
            <span className="hero-chip">Enterprise Technology Partner</span>
            <h1>Your Success, Powered by Our Expertise</h1>
            <p>Scalable IT systems, secure operations, and measurable business growth from one agile technology partner.</p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-brand">
                Talk to Our Experts
              </Link>
              <Link to="/services" className="btn btn-outline">
                Explore Our Services
              </Link>
            </div>
            <div className="kpis">
              <div>
                <strong>98%</strong>
                <span>Client Retention</span>
              </div>
              <div>
                <strong>24x7</strong>
                <span>Global Support</span>
              </div>
              <div>
                <strong>350+</strong>
                <span>Projects Delivered</span>
              </div>
            </div>
          </div>
          <aside className="glass-panel" data-aos="fade-left">
            <h2>Execution Excellence Framework</h2>
            <ul>
              <li>
                <i className="fa-solid fa-circle-check"></i> Security-first architecture
              </li>
              <li>
                <i className="fa-solid fa-circle-check"></i> Transparent cost governance
              </li>
              <li>
                <i className="fa-solid fa-circle-check"></i> Rapid implementation sprints
              </li>
              <li>
                <i className="fa-solid fa-circle-check"></i> Continuous monitoring and optimization
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="section-gap muted-bg">
        <div className="container split two-col">
          <div data-aos="fade-up">
            <SectionHeader
              title="About Consultix Technologies"
              subtitle="Enterprise IT specialists delivering cost-efficient, high-impact solutions."
            />
            <p>We work as an extension of your team with transparent execution and predictable outcomes.</p>
          </div>
          <div className="cards-grid cols-2">
            <article className="card" data-aos="zoom-in">
              <h3>Mission</h3>
              <p>Deliver smart, scalable IT solutions that enhance security, optimize efficiency, and reduce costs.</p>
            </article>
            <article className="card" data-aos="zoom-in" data-aos-delay="120">
              <h3>Vision</h3>
              <p>Driving innovation and efficiency for sustainable success in a digital world.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section-gap">
        <div className="container">
          <SectionHeader
            title="Focus Areas"
            subtitle="Business-first priorities that guide every engagement."
            centered
          />
          <div className="cards-grid cols-3">
            {focusAreas.map((item) => (
              <article className="card" key={item.title} data-aos="fade-up">
                <div className="icon-chip">
                  <i className={item.icon}></i>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-gap muted-bg">
        <div className="container">
          <SectionHeader title="How We Transform Your Business" centered />
          <div className="timeline-grid">
            {transformationSteps.map((step, index) => (
              <article className="timeline-item" key={step.title} data-aos="fade-up">
                <span>{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-gap">
        <div className="container">
          <SectionHeader title="Consultix in Motion" subtitle="Visualizing how strategy, engineering, and support work together." centered />
          <div className="motion-scene" data-aos="zoom-in">
            <div className="scene-core">
              <strong>CT</strong>
              <span>Unified Delivery</span>
            </div>
            <div className="scene-node n1">Assess</div>
            <div className="scene-node n2">Build</div>
            <div className="scene-node n3">Integrate</div>
            <div className="scene-node n4">Optimize</div>
            <div className="scene-node n5">Scale</div>
          </div>
        </div>
      </section>

      <section className="section-gap">
        <div className="container">
          <SectionHeader title="Our Partners" subtitle="Trusted by Global Technology Leaders" centered />
          <PartnerSlider items={partners} />
        </div>
      </section>

      <section className="section-gap muted-bg">
        <div className="container">
          <SectionHeader title="Meet Our Team" centered />
          <div className="cards-grid cols-5">
            {team.map((member) => (
              <article className="card team-card" key={member.name} data-aos="fade-up">
                <img src={member.image} alt={member.name} loading="lazy" />
                <h3>{member.name}</h3>
                <p className="role">{member.role}</p>
                <p>{member.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-gap">
        <div className="container">
          <SectionHeader title="What Clients Say" centered />
          <TestimonialSlider items={testimonials} />
        </div>
      </section>
    </>
  );
}
