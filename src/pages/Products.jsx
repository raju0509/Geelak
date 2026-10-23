import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import InquiryCTA from "../sections/InquiryCTA";
import { ArrowRight, Coffee, Globe2, Leaf } from "lucide-react";

const coffeeHighlights = [
  {
    number: "01",
    title: "Carefully Sourced",
    description:
      "Building connections with trusted Indian coffee origins to support consistent sourcing and quality.",
    icon: Leaf,
  },
  {
    number: "02",
    title: "Arabica & Robusta",
    description:
      "Explore two well-known coffee varieties for different preferences and market requirements.",
    icon: Coffee,
  },
  {
    number: "03",
    title: "Global Connections",
    description:
      "Connecting Indian coffee sourcing with international buyers through reliable business relationships.",
    icon: Globe2,
  },
];

function Products() {
  return (
    <>
      <Navbar />

      <main className="coffee-products-page">
        {/* HERO */}

        <section className="products-page-hero">
          <div className="container products-hero-layout">
            <div className="products-hero-copy">
              <span className="section-eyebrow">
                GEELAK EXPORTS · OUR COFFEE
              </span>

              <h1>
                Rooted in India.
                <span>Made for the World.</span>
              </h1>

              <p>
                Discover Indian coffee through a commitment to thoughtful
                sourcing, dependable supply, and meaningful international
                partnerships.
              </p>

              <a className="products-hero-link" href="/contact">
                Explore Business Opportunities
                <ArrowRight size={18} />
              </a>
            </div>

            <div className="products-hero-visual">
              <img
                src="/images/products/coffee.jpg"
                alt="Coffee representing GEELAK's Indian coffee export business"
              />

              <div className="products-hero-image-caption">
                <span>INDIAN COFFEE</span>
                <span>QUALITY · SOURCING · EXPORTS</span>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}

        <section className="coffee-introduction section">
          <div className="container coffee-introduction-layout">
            <div>
              <span className="section-eyebrow">
                OUR COFFEE STORY
              </span>

              <h2>
                Good coffee begins
                <span>with good sourcing.</span>
              </h2>
            </div>

            <p>
              At GEELAK, our focus is on connecting Indian coffee sourcing
              with international business opportunities. We aim to build
              lasting relationships through clear communication, reliable
              service, and attention to the needs of our buyers.
            </p>
          </div>
        </section>

        {/* COFFEE VARIETIES */}

        <section className="coffee-varieties-section section">
          <div className="container">
            <div className="coffee-varieties-heading">
              <span className="section-eyebrow">EXPLORE OUR VARIETIES</span>
              <h2>
                Two coffee varieties.
                <span>One global connection.</span>
              </h2>
              <p>
                Connect with GEELAK to discuss our Arabica and Robusta coffee
                offerings and your sourcing requirements.
              </p>
            </div>

            <div className="coffee-varieties-grid">
              <article className="coffee-variety-card">
                <div className="coffee-variety-image">
                  <img
                    src="/images/products/coffee.jpg"
                    alt="Coffee beans representing the Arabica coffee offering"
                    loading="lazy"
                  />
                  <span>01 / ARABICA</span>
                </div>
                <div className="coffee-variety-content">
                  <span className="section-eyebrow">INDIAN COFFEE</span>
                  <h3>Arabica Coffee</h3>
                  <p>
                    Explore our Arabica coffee offering. Contact our team
                    to discuss availability, specifications, and your
                    business requirements.
                  </p>
                  <a href="/contact" className="coffee-variety-link">
                    Inquire About Arabica <ArrowRight size={17} />
                  </a>
                </div>
              </article>

              <article className="coffee-variety-card">
                <div className="coffee-variety-image">
                  <img
                    src="/images/products/coffee.jpg"
                    alt="Coffee beans representing the Robusta coffee offering"
                    loading="lazy"
                  />
                  <span>02 / ROBUSTA</span>
                </div>
                <div className="coffee-variety-content">
                  <span className="section-eyebrow">INDIAN COFFEE</span>
                  <h3>Robusta Coffee</h3>
                  <p>
                    Discover our Robusta coffee offering. Contact our team
                    to discuss availability, specifications, and your
                    business requirements.
                  </p>
                  <a href="/contact" className="coffee-variety-link">
                    Inquire About Robusta <ArrowRight size={17} />
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* COFFEE HIGHLIGHTS */}

        <section className="coffee-highlights-section section">
          <div className="container">
            <div className="coffee-section-heading">
              <span className="section-eyebrow">
                THE GEELAK APPROACH
              </span>

              <h2>
                More than coffee.
                <span>A trusted connection.</span>
              </h2>

              <p>
                A considered approach to sourcing, coffee varieties,
                and international trade.
              </p>
            </div>

            <div className="coffee-highlights-grid">
              {coffeeHighlights.map((item) => {
                const Icon = item.icon;

                return (
                  <article className="coffee-highlight-card" key={item.number}>
                    <div className="coffee-highlight-top">
                      <span>{item.number}</span>
                      <Icon size={25} strokeWidth={1.5} />
                    </div>

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* EXPORT MESSAGE */}

        <section className="products-message section">
          <div className="container">
            <div className="products-message-inner">
              <span className="section-eyebrow">
                FROM INDIA TO INTERNATIONAL MARKETS
              </span>

              <h2>
                Your next coffee
                <span>business connection starts here.</span>
              </h2>

              <p>
                Connect with GEELAK to discuss your coffee sourcing
                requirements, business needs, and export inquiries.
              </p>

              <a className="coffee-export-link" href="/contact">
                Talk to Our Team
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </section>

        <InquiryCTA />
      </main>

      <Footer />
    </>
  );
}

export default Products;
