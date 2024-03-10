import React, { useState, useEffect } from "react";
import "./Common.css";
import { NavLink, Link } from "react-router-dom";

// Image Imports

import logo from "../../../images/logo.png";

// End of Image Imports

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const handleScroll = () => {
    const position = window.scrollY;
    if (position > 0) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  };
  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div className="container">
          <Link to="/">
            <div className="logo">
              <img src={logo} alt="Logo" />
            </div>
          </Link>
          <div className="middle-menu-items">
            <ul className="header-menu-items">
              <NavLink to="/" className="menu-link">
                <li>Home</li>
              </NavLink>
              <NavLink to="/services" className="menu-link">
                <li>Our Services</li>
              </NavLink>
              <NavLink to="about" className="menu-link">
                <li>About Us</li>
              </NavLink>
              <NavLink to="/careers" className="menu-link">
                <li>Careers</li>
              </NavLink>
              <NavLink to="contact" className="menu-link">
                <li>Contact Us</li>
              </NavLink>
            </ul>
            <div className="right-contact-options">
              <a href="tel:+15198682699">
                <button className="home-contact-btn">
                  <box-icon
                    type="solid"
                    name="phone-call"
                    animation="tada"
                    size="md"
                  ></box-icon>
                  Call Now
                </button>
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
