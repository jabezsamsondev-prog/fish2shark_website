import React, { useState, useEffect } from "react";
import "./Common.css";
import { NavLink, Link } from "react-router-dom";

// Image Imports

import logo from "../../../images/logo.png";
import whatsappIcon from "../../../images/whatsapp.svg";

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
      <div className="header-top">
        <div className="container header-content">
          <h6>Fish2Shark Inc., Ontario, CA</h6>
          <ul className="header-top-right">
            <li>
              <a href="mailto:biz@fish2shark.com" className="header-links">
                <box-icon
                  type="solid"
                  color="#fff"
                  name="envelope"
                  size="md"
                ></box-icon>
                biz@fish2shark.com
              </a>
            </li>
            <li>
              <a href="tel:+15488883355" className="header-links">
                <box-icon
                  type="solid"
                  color="#fff"
                  name="phone-call"
                  size="md"
                ></box-icon>
                +1 (548) 888-3355
              </a>
            </li>
            <li>
              <Link to="/about" className="header-links">
                About us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="header-links">
                Contact us
              </Link>
            </li>
          </ul>
        </div>
      </div>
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
              <NavLink to="/careers" className="menu-link">
                <li>Careers</li>
              </NavLink>
            </ul>
            <div className="right-contact-options">
              <a href="tel:+15488883355">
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
              <a
                href="https://wa.me/+15198682699"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="home-contact-btn">
                  <img src={whatsappIcon} alt="WhatsApp" />
                  WhatsApp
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
