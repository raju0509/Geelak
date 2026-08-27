import { ArrowUpRight } from "lucide-react";

const products = [
  {
    number: "01",
    name: "Coffee",
    category: "Premium Indian Coffee",
    description:
      "We source and export quality Arabica and Robusta from trusted Indian origins, delivering consistent quality and reliable supply to global markets.",
    image: "/images/products/coffee.jpg",
  },
  {
    number: "02",
    name: "Agriculture Products",
    category: "Agricultural Produce",
    description:
      "Selected agricultural products sourced from India and prepared for international markets.",
    image: "/images/products/agriculture.jpg",
  },
  {
    number: "03",
    name: " Vegan Leather",
    category: "Sustainable Leather",
    description:
      "Premium vegan leather from India, crafted for modern brands that value quality, performance, and sustainability.",
    image: "/images/products/leather.jpg",
  },
];

function ProductsPreview() {
  return (
    <section className="products-preview section" id="products-preview">
      <div className="container">

        {/* Section Header */}
        <div className="products-header">

          <div>
            <span className="section-eyebrow">
              OUR PRODUCTS
            </span>

            <h2 className="section-heading">
              Products That
              <span>Cross Borders.</span>
            </h2>
          </div>

          <p className="products-intro">
            We bring <strong>carefully selected Indian products</strong>{" "}
            to customers across global markets, with a focus on{" "}
            <strong>quality, reliability,</strong> and{" "}
            <strong>long-term partnerships.</strong>
          </p>

        </div>

        {/* Product Cards */}
        <div className="products-grid">

          {products.map((product) => (
            <article
              className="product-card"
              key={product.number}
            >

              {/* Product Image */}
              <div className="product-image">

                <img
                  src={product.image}
                  alt={product.name}
                />

                <span className="product-number">
                  {product.number}
                </span>

                <a
                  href="/products"
                  className="product-arrow"
                  aria-label={`View ${product.name}`}
                >
                  <ArrowUpRight size={21} />
                </a>

              </div>

              {/* Product Content */}
              <div className="product-card-content">

                <span className="product-category">
                  {product.category}
                </span>

                <h3>
                  {product.name}
                </h3>

                <p>
                  {product.description}
                </p>

                <a
                  href="/products"
                  className="product-link"
                >
                  Explore Product
                  <ArrowUpRight size={16} />
                </a>

              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default ProductsPreview;