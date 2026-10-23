import {
  ArrowRight,
  CheckCircle2,
  Coffee,
  Globe2,
  Leaf,
} from "lucide-react";

function AboutPreview() {
  const points = [
    "Thoughtful Indian coffee sourcing",
    "Quality-focused export support",
    "Long-term international partnerships",
  ];

  return (
    <section className="about-preview section" id="about-preview">
      <div className="container">
        <div className="about-preview-grid">
          {/* Content */}

          <div className="about-preview-content">
            <span className="section-eyebrow">
              OUR STORY · OUR COFFEE
            </span>

            <h2 className="section-heading">
              Rooted in India.
              <span>Connected to the World.</span>
            </h2>

            <p className="about-preview-text">
              At GEELAK, we connect Indian coffee sourcing with
              international opportunities through thoughtful sourcing,
              dependable supply, and professional service.
            </p>

            <p className="about-preview-text">
              Our focus is on building meaningful business relationships
              that bring trusted Indian coffee suppliers and global buyers
              closer together.
            </p>

            <div className="about-points">
              {points.map((point) => (
                <div className="about-point" key={point}>
                  <CheckCircle2 size={18} />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <a href="/about" className="about-link">
              <span>Discover Our Story</span>
              <ArrowRight size={17} />
            </a>
          </div>

          {/* Coffee Image */}

          <div className="about-preview-image">
            <div className="about-image-frame">
              <img
                src="/images/products/coffee.jpg"
                alt="Coffee beans and ground coffee representing GEELAK's coffee export business"
                loading="lazy"
              />

              <div className="about-image-shade" />

              <div className="about-image-badge">
                <Coffee size={21} strokeWidth={1.5} />

                <div>
                  <span>INDIAN COFFEE</span>
                  <small>From Indian Origins to Global Markets</small>
                </div>
              </div>

              <div className="about-image-side-label">
                <Leaf size={15} />
                <span>QUALITY · SOURCING · CONNECTIONS</span>
              </div>
            </div>

            <div className="about-image-caption">
              <Globe2 size={17} />
              <span>Connecting Indian coffee with global buyers</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutPreview;