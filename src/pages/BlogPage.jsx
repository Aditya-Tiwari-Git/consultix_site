import FAQAccordion from "../components/FAQAccordion";
import NewsletterCard from "../components/NewsletterCard";
import PageHero from "../components/PageHero";
import SectionHeader from "../components/SectionHeader";
import { blogs, faqs } from "../data/siteData";

export default function BlogPage() {
  return (
    <>
      <PageHero
        badge="Insights"
        title="Consultix Blog"
        text="Thought leadership on cloud modernization, cybersecurity, IT operations, and digital transformation."
      />

      <section className="section-gap">
        <div className="container">
          <SectionHeader title="Latest Articles" />
          <div className="cards-grid cols-3">
            {blogs.map((post) => (
              <article className="card" key={post.title} data-aos="fade-up">
                <p className="meta">
                  {post.category} | {post.date}
                </p>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <a href="#" className="btn btn-link">
                  Read More
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-gap muted-bg">
        <div className="container">
          <SectionHeader title="Frequently Asked Questions" />
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <NewsletterCard />
    </>
  );
}
