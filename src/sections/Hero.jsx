import { ArrowRight, Coffee, Globe2, Leaf } from "lucide-react";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-background" />
      <div className="hero-overlay" />

      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-label">
            <Coffee size={18} />
            <span>GEELAK EXPORTS · INDIAN COFFEE</span>
          </div>

          <h1 className="hero-title">
            Exceptional Coffee.
            <span>Global Connections.</span>
          </h1>

          <p className="hero-description">
            Discover Indian coffee through thoughtful sourcing,
            dependable supply, and meaningful partnerships with
            international buyers.
          </p>

          <div className="hero-actions">
            <a href="/products" className="hero-btn hero-btn-primary">
              <span>Explore Our Coffee</span>
              <ArrowRight size={18} />
            </a>

            <a href="/contact" className="hero-btn hero-btn-secondary">
              Send an Inquiry
            </a>
          </div>

          <div className="hero-trust-label">
            <span className="hero-trust-line" />
            <span>FROM INDIAN ORIGINS TO GLOBAL MARKETS</span>
          </div>
        </div>

        <div className="hero-bottom">
          <div className="hero-highlight">
            <span className="hero-highlight-icon">
              <Leaf size={21} strokeWidth={1.5} />
            </span>

            <div>
              <strong>Thoughtful Sourcing</strong>
              <p>Building connections with Indian coffee origins.</p>
            </div>
          </div>

          <div className="hero-highlight">
            <span className="hero-highlight-icon">
              <Coffee size={21} strokeWidth={1.5} />
            </span>

            <div>
              <strong>Quality Focused</strong>
              <p>Attentive to buyer requirements and consistency.</p>
            </div>
          </div>

          <div className="hero-highlight">
            <span className="hero-highlight-icon">
              <Globe2 size={21} strokeWidth={1.5} />
            </span>

            <div>
              <strong>Global Partnerships</strong>
              <p>Connecting Indian coffee with international buyers.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
