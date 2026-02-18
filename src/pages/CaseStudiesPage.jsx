import PageHero from "../components/PageHero";
import PartnerSlider from "../components/PartnerSlider";
import SectionHeader from "../components/SectionHeader";
import { caseStudies, partners, techStack, transformationSteps } from "../data/siteData";

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        badge="Outcome Driven"
        title="Case Studies"
        text="Proven enterprise outcomes across service desk modernization, cloud optimization, and digital operations."
      />

      <section className="section-gap">
        <div className="container">
          <SectionHeader title="Featured Success Stories" />
          <div className="cards-grid cols-3">
            {caseStudies.map((item) => (
              <article className="card" key={item.title} data-aos="fade-up">
                <p className="meta">{item.impact}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-gap muted-bg">
        <div className="container">
          <SectionHeader title="Transformation Lifecycle" centered />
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
          <SectionHeader title="Trusted by Global Technology Leaders" centered />
          <PartnerSlider items={partners} />
        </div>
      </section>

      <section className="section-gap muted-bg">
        <div className="container">
          <SectionHeader title="Delivery Toolchain" centered />
          <div className="pill-wrap" data-aos="zoom-in">
            {techStack.map((item) => (
              <span className="pill" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
