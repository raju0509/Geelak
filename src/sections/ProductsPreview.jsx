import { ArrowRight, Coffee, Globe2, Leaf } from "lucide-react";

const products = [
  {
    number: "01",
    name: "Arabica Coffee",
    subtitle: "A distinctive coffee variety",
    description:
      "Explore GEELAK's Arabica coffee offering. Contact our team to discuss available specifications, sourcing requirements, and export inquiries.",
    image: "/images/products/coffee.jpg",
    alt: "Coffee beans representing GEELAK's Arabica coffee offering",
    label: "ARABICA",
  },
  {
    number: "02",
    name: "Robusta Coffee",
    subtitle: "A recognised coffee variety",
    description:
      "Discover GEELAK's Robusta coffee offering. Connect with our team to discuss your requirements, product availability, and export inquiries.",
    image: "/images/products/coffee.jpg",
    alt: "Coffee beans representing GEELAK's Robusta coffee offering",
    label: "ROBUSTA",
  },
];

function ProductsPreview() {
  return (
    <section className="products-preview section" id="products-preview">
      <div className="container">
        <div className="products-header">
          <div>
            <span className="section-eyebrow">OUR COFFEE COLLECTION</span>

            <h2 className="section-heading">
              Discover Our Coffee.
              <span>Indian Origins. Global Reach.</span>
            </h2>
          </div>

          <p className="products-intro">
            GEELAK connects Indian coffee sourcing with international
            opportunities through dependable communication, thoughtful
            sourcing, and professional export support.
          </p>
        </div>

        <div className="geelak-coffee-grid">
          {products.map((product) => (
            <article className="geelak-coffee-card" key={product.number}>
              <a
                href="/products"
                className="geelak-coffee-card-image"
                aria-label={`Explore ${product.name}`}
              >
                <img src={product.image} alt={product.alt} loading="lazy" />

                <span className="geelak-coffee-card-number">
                  {product.number}
                </span>

                <span className="geelak-coffee-card-label">
                  {product.label}
                </span>

                <span className="geelak-coffee-card-arrow">
                  <ArrowRight size={21} />
                </span>
              </a>

              <div className="geelak-coffee-card-content">
                <span className="geelak-coffee-card-eyebrow">
                  INDIAN COFFEE
                </span>

                <h3>{product.name}</h3>

                <h4>{product.subtitle}</h4>

                <p>{product.description}</p>

                <a href="/contact" className="geelak-coffee-card-link">
                  Inquire About {product.name}
                  <ArrowRight size={17} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="geelak-coffee-footer">
          <div className="geelak-coffee-footer-message">
            <span className="section-eyebrow">
              YOUR COFFEE SOURCING PARTNER
            </span>

            <h3>Let's build a global connection.</h3>

            <p>
              Tell us about your coffee requirements and connect with our team.
            </p>
          </div>

          <a href="/contact" className="geelak-coffee-footer-button">
            Send an Inquiry
            <ArrowRight size={18} />
          </a>
        </div>

        <div className="geelak-coffee-trust">
          <div>
            <Leaf size={20} />
            <span>Thoughtful Sourcing</span>
          </div>

          <div>
            <Coffee size={20} />
            <span>Indian Coffee Varieties</span>
          </div>

          <div>
            <Globe2 size={20} />
            <span>Global Partnerships</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductsPreview;
