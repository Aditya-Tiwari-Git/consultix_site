import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import SectionHeader from "../components/SectionHeader";
import { products } from "../data/siteData";

export default function ProductsPage() {
  return (
    <>
      <PageHero
        badge="Product Engineering"
        title="Our Products with Video Demos"
        text="Purpose-built products for smarter operations, faster response, and better customer experience."
      />

      <section className="section-gap">
        <div className="container">
          <SectionHeader title="Product Portfolio" subtitle="Interactive demos with production-ready architecture." />
          <div className="cards-grid cols-2">
            {products.map((product) => (
              <article className="card product-card" key={product.title} data-aos="fade-up">
                <div className="video-box">
                  <iframe
                    src={product.video}
                    title={`${product.title} video demo`}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  ></iframe>
                </div>
                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <Link to="/contact" className="btn btn-outline">
                  Request Demo
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
