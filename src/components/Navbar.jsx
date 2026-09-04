import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

import "../../src/styles/navbar.css";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("/");

  const currentPath = window.location.pathname;

  /*
   * Determine active navigation item
   */
  const isActive = (path) => {
    // Homepage:
    // activeSection controls the navigation
    if (currentPath === "/") {
      return activeSection === path;
    }

    // Other pages:
    // active item is based on the current URL
    if (path === "/") {
      return currentPath === "/";
    }

    return currentPath.startsWith(path);
  };


  /*
   * Homepage scroll spy
   *
   * Only these major sections control
   * the navbar active state.
   */
  useEffect(() => {
    if (currentPath !== "/") {
      return;
    }

    const sections = [
      {
        id: "home",
        path: "/",
      },
      {
        id: "about-preview",
        path: "/about",
      },
      {
        id: "products-preview",
        path: "/products",
      },

      {
        id: "why-choose", 
        path: "/contact"
      },
      

      {
        id: "global-reach",
        path: "/contact",
      },


      
    ];


    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;

      let current = "/";


      sections.forEach((section) => {
        const element = document.getElementById(section.id);

        if (!element) {
          return;
        }


        const sectionTop =
          element.getBoundingClientRect().top +
          window.scrollY;


        if (scrollPosition >= sectionTop) {
          current = section.path;
        }
      });


      setActiveSection(current);
    };


    window.addEventListener("scroll", handleScroll);

    // Check active section immediately
    handleScroll();


    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [currentPath]);


  /*
   * Close mobile menu
   */
  const closeMenu = () => {
    setIsMenuOpen(false);
  };


  return (
    <header className="navbar">

      <div className="navbar-container">

        {/* ================================
            LOGO
        ================================= */}

        <a
          href="/"
          className="navbar-logo"
          onClick={closeMenu}
        >
          <img
            src="/images/logo/geelak-logo.png"
            alt="GEELAK Exports Private Limited"
          />
        </a>


        {/* ================================
            BRAND TEXT
        ================================= */}

        <div className="navbar-brand-text">

          <div className="navbar-brand-title">
            GEELAK EXPORTS
          </div>

          <div className="navbar-brand-tagline">
            QUALITY. TRUST. GLOBAL REACH.
          </div>

        </div>


        {/* ================================
            DESKTOP NAVIGATION
        ================================= */}

        <nav className="navbar-nav">

          {/* HOME */}

          <a
            href="/"
            className={`navbar-link ${
              isActive("/") ? "active" : ""
            }`}
          >
            Home
          </a>


          {/* ABOUT */}

          <a
            href="/about"
            className={`navbar-link ${
              isActive("/about") ? "active" : ""
            }`}
          >
            About
          </a>


          {/* PRODUCTS */}

          <a
            href="/products"
            className={`navbar-link ${
              isActive("/products") ? "active" : ""
            }`}
          >
            Products
          </a>


          {/* CONTACT */}

          <a
            href="/contact"
            className={`navbar-link ${
              isActive("/contact") ? "active" : ""
            }`}
          >
            Contact
          </a>


          {/* INQUIRY CTA */}

          <a
            href="/contact"
            className="navbar-cta"
          >
            <span>Inquire Now</span>
            <ArrowRight size={16} />
          </a>

        </nav>


        {/* ================================
            MOBILE MENU BUTTON
        ================================= */}

        <button
          type="button"
          className="navbar-menu-button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={
            isMenuOpen
              ? "Close menu"
              : "Open menu"
          }
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <X size={28} />
          ) : (
            <Menu size={28} />
          )}
        </button>

      </div>


      {/* ================================
          MOBILE NAVIGATION
      ================================= */}

      <div
        className={`mobile-menu ${
          isMenuOpen
            ? "mobile-menu-open"
            : ""
        }`}
      >

        <nav className="mobile-nav">

          {/* HOME */}

          <a
            href="/"
            className={`mobile-nav-link ${
              isActive("/") ? "active" : ""
            }`}
            onClick={closeMenu}
          >
            Home
          </a>


          {/* ABOUT */}

          <a
            href="/about"
            className={`mobile-nav-link ${
              isActive("/about") ? "active" : ""
            }`}
            onClick={closeMenu}
          >
            About
          </a>


          {/* PRODUCTS */}

          <a
            href="/products"
            className={`mobile-nav-link ${
              isActive("/products") ? "active" : ""
            }`}
            onClick={closeMenu}
          >
            Products
          </a>


          {/* CONTACT */}

          <a
            href="/contact"
            className={`mobile-nav-link ${
              isActive("/contact") ? "active" : ""
            }`}
            onClick={closeMenu}
          >
            Contact
          </a>


          {/* MOBILE INQUIRY CTA */}

          <a
            href="/contact"
            className="mobile-nav-cta"
            onClick={closeMenu}
          >
            <span>Inquire Now</span>
            <ArrowRight size={17} />
          </a>

        </nav>

      </div>

    </header>
  );
}

export default Navbar;