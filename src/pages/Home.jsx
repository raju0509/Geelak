import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";

import Hero from "../sections/Hero";
import TrustBar from "../sections/TrustBar";
import AboutPreview from "../sections/AboutPreview";
import ProductsPreview from "../sections/ProductsPreview";
import WhyChooseUs from "../sections/WhyChooseUs";
import GlobalReach from "../sections/GlobalReach";
import InquiryCTA from "../sections/InquiryCTA";

function Home() {
  return (
    <>
      <Navbar />

      <main>

        {/* HERO */}
        <Hero />

        {/* TRUST BAR */}
        <ScrollReveal>
          <TrustBar />
        </ScrollReveal>

        {/* ABOUT */}
        <ScrollReveal>
          <AboutPreview />
        </ScrollReveal>

        {/* PRODUCTS */}
        <ScrollReveal>
          <ProductsPreview />
        </ScrollReveal>

        {/* WHY CHOOSE US */}
        <ScrollReveal>
          <WhyChooseUs />
        </ScrollReveal>

        {/* GLOBAL REACH */}
        <ScrollReveal>
          <GlobalReach />
        </ScrollReveal>

        {/* INQUIRY */}
        <ScrollReveal>
          <InquiryCTA />
        </ScrollReveal>

        <Footer />

      </main>
    </>
  );
}

export default Home;