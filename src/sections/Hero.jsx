import { ArrowRight, Globe2 } from "lucide-react";

function Hero() {
  return (
    <section className="hero" id="home">

      {/* Background */}
      <div className="hero-background" />
      <div className="hero-overlay" />

      {/* Decorative animated elements */}
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />

      <div className="container hero-container">

        <div className="hero-content">

          {/* Label */}
          <div className="hero-label hero-animate hero-delay-1">
            <Globe2 size={17} />
            <span>GLOBAL EXPORTS</span>
          </div>

          {/* Main heading */}
          <h1 className="hero-title hero-animate hero-delay-2">
            Moving Business
            <span>Beyond Borders.</span>
          </h1>

          {/* Description */}
          <p className="hero-description hero-animate hero-delay-3">
            Connecting quality products from India with opportunities
            across global markets.
          </p>

          {/* Buttons */}
          <div className="hero-actions hero-animate hero-delay-4">

            <a
              href="/products"
              className="hero-btn hero-btn-primary"
            >
              <span>Explore Products</span>
              <ArrowRight size={18} />
            </a>

            <a
              href="/contact"
              className="hero-btn hero-btn-secondary"
            >
              Send an Inquiry
            </a>

          </div>

        </div>


        {/* Bottom highlights */}
        <div className="hero-bottom">

          <div className="hero-highlight hero-highlight-animate">
            <span className="hero-highlight-number">01</span>

            <div>
              <strong>Quality Focused</strong>
              <p>
                Products prepared for global markets.
              </p>
            </div>
          </div>


          <div className="hero-highlight hero-highlight-animate">
            <span className="hero-highlight-number">02</span>

            <div>
              <strong>Global Vision</strong>
              <p>
                Connecting Indian products with the world.
              </p>
            </div>
          </div>


          <div className="hero-highlight hero-highlight-animate">
            <span className="hero-highlight-number">03</span>

            <div>
              <strong>Reliable Trade</strong>
              <p>
                Focused on professional export solutions.
              </p>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;