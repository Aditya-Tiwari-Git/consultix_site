import PageHero from "../components/PageHero";
import SectionHeader from "../components/SectionHeader";
import {
  applicationSolutions,
  coreServices,
  infrastructureSolutions,
  serviceEcosystem,
  serviceHighlights,
  servicePackages,
  techStack
} from "../data/siteData";

function ServiceLane({ title, icon, items }) {
  return (
    <article className="card service-lane-card" data-aos="fade-up">
      <div className="service-lane-head">
        <span className="icon-chip">
          <i className={icon}></i>
        </span>
        <h3>{title}</h3>
      </div>
      <div className="chip-grid">
        {items.slice(0, 8).map((item) => (
          <span className="pill" key={item}>
            {item}
          </span>
        ))}
      </div>
    </article>
  );
}

function OrbitMap() {
  return (
    <div className="solution-orbit-wrap" data-aos="zoom-in">
      <div className="solution-orbit">
        <div className="orbit-ring ring-1"></div>
        <div className="orbit-ring ring-2"></div>
        <div className="orbit-ring ring-3"></div>

        <div className="orbit-core">
          <div className="orbit-core-logo">CT</div>
          <p>Consultix Platform</p>
        </div>

        {serviceEcosystem.map((node) => (
          <article
            key={node.title}
            className="orbit-node"
            style={{
              "--orbit-angle": `${node.angle}deg`,
              "--orbit-radius": `${node.radius}px`
            }}
          >
            <div className="orbit-node-head">
              <span className="icon-chip">
                <i className={node.icon}></i>
              </span>
              <h3>{node.title}</h3>
            </div>
            <div className="orbit-tags">
              {node.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function HighlightStrip() {
  return (
    <div className="highlight-strip" data-aos="fade-up">
      {serviceHighlights.map((item) => (
        <article className="highlight-pill" key={item.title}>
          <div className="icon-chip">
            <i className={item.icon}></i>
          </div>
          <h3>{item.title}</h3>
          <p>{item.subtitle}</p>
        </article>
      ))}
    </div>
  );
}

export default function ServicesPage() {
  const marqueeItems = [...coreServices, ...applicationSolutions, ...infrastructureSolutions];

  return (
    <>
      <PageHero
        badge="Service Experience"
        title="Services and Solution Portfolio"
        text="Compact, connected, and scalable capabilities designed for modern enterprise operations."
      />

      <section className="section-gap">
        <div className="container">
          <SectionHeader
            title="An Integrated Service Ecosystem"
            subtitle="One central delivery engine. Multiple business outcomes."
            centered
          />

          <div className="services-showcase-grid">
            <div className="card service-copy-card" data-aos="fade-right">
              <h3>One Engine. Multiple Outcomes.</h3>
              <p>
                We combine consulting, engineering, and support into a single operating model so every initiative
                ships faster and scales with less friction.
              </p>
              <ul>
                <li>
                  <i className="fa-solid fa-check"></i> Lower execution overhead
                </li>
                <li>
                  <i className="fa-solid fa-check"></i> Better governance visibility
                </li>
                <li>
                  <i className="fa-solid fa-check"></i> Faster business impact
                </li>
              </ul>
            </div>
            <OrbitMap />
          </div>

          <HighlightStrip />
        </div>
      </section>

      <section className="service-marquee-wrap">
        <div className="service-marquee">
          <div className="service-marquee-track">
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <span key={`${item}-${index}`}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section-gap muted-bg">
        <div className="container">
          <SectionHeader title="Service Lanes" subtitle="Everything grouped into clear, modular delivery lanes." />
          <div className="cards-grid cols-3">
            <ServiceLane title="Core Services" icon="fa-solid fa-briefcase" items={coreServices} />
            <ServiceLane title="Application Solutions" icon="fa-solid fa-layer-group" items={applicationSolutions} />
            <ServiceLane title="Infrastructure Solutions" icon="fa-solid fa-server" items={infrastructureSolutions} />
          </div>
        </div>
      </section>

      <section className="section-gap">
        <div className="container">
          <SectionHeader title="Service Packages" subtitle="Simple plans with enterprise-grade execution." centered />
          <div className="cards-grid cols-3">
            {servicePackages.map((pack) => (
              <article className={`card package-card${pack.featured ? " featured" : ""}`} key={pack.name} data-aos="zoom-in">
                <p className="plan-label">{pack.name}</p>
                <h3>{pack.users}</h3>
                <ul>
                  {pack.features.slice(0, 4).map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <button className="btn btn-outline" type="button">
                  Choose Plan
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-gap muted-bg">
        <div className="container">
          <SectionHeader title="Technology Stack" subtitle="Platform-ready tools behind our delivery model." centered />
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
