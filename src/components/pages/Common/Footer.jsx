import React, { useState } from "react";
import { Row, Col } from "reactstrap";
import { Link } from "react-router-dom";
import RequestCallback from "./RequestCallback";

// Image Imports

import logo from "../../../images/logo.png";
import x from "../../../images/x.svg";

// End of Image Imports

function Footer() {
  // Modal
  const [modal, setModal] = useState(false);

  //  Toggle Modal
  const toggle = () => setModal(!modal);
  return (
    <>
      <footer className="footer">
        <div className="container">
          <Row>
            <Col sm="12" lg="5" md="5">
              <div className="logo">
                <img src={logo} alt="Logo" />
              </div>
              <div className="logo-text">
                <h5>Fish2Shark Inc.</h5>
                <p>
                  We are a Marketing Agency based out of Ontario, Canada
                  offering a plethora of offline marketing solutions for your
                  business.
                </p>
              </div>
              {/* <h4>CONTACT INFO</h4> */}
              <ul className="footer-contact-info-wrap">
                <li>
                  <a
                    href="tel:+15488883355"
                    rel="noreferrer noopener"
                    target="_blank"
                  >
                    <i class="bx bx-phone-call"></i>
                    <h6>+1 (548) 888-3355</h6>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:biz@fish2shark.com"
                    rel="noreferrer noopener"
                    target="_blank"
                  >
                    <i class="bx bx-envelope"></i>
                    <h6>biz@fish2shark.com</h6>
                  </a>
                </li>
                <li>
                  <a
                    href="https://maps.app.goo.gl/cbUV9XK2V1iqcpC4A"
                    rel="noreferrer noopener"
                    target="_blank"
                  >
                    <i class="bx bxs-map-pin"></i>
                    <h6>
                      99, Pond Mills Road, London, <br /> Ontario, Canada N5Z
                      0B4
                    </h6>
                  </a>
                </li>
              </ul>
            </Col>
            <Col sm="12" lg="3" md="3">
              <h4>Quick Links</h4>
              <ul className="footer-links-info-wrap">
                <li>
                  <Link to="/">
                    Home
                    <i class="bx bx-right-arrow-alt"></i>
                  </Link>
                </li>
                <li>
                  <Link to="/services">
                    Services <i class="bx bx-right-arrow-alt"></i>
                  </Link>
                </li>
                <li>
                  <Link to="/about">
                    About us <i class="bx bx-right-arrow-alt"></i>
                  </Link>
                </li>
                <li>
                  <Link to="/contact">
                    Contact us <i class="bx bx-right-arrow-alt"></i>
                  </Link>
                </li>
                <li>
                  <Link to="/careers">
                    Careers <i class="bx bx-right-arrow-alt"></i>
                  </Link>
                </li>
                <li>
                  <Link onClick={toggle}>
                    Request a call <i class="bx bx-right-arrow-alt"></i>
                  </Link>
                </li>
              </ul>
            </Col>
            <Col sm="12" lg="4" md="6">
              <h4>FOR INTERNSHIPS</h4>
              <ul className="footer-links-info-wrap">
                <li>
                  <h6>
                    Send your resumes to{" "}
                    <a href="mailto:biz@fish2shark.com">
                      <span>biz@fish2shark.com</span>
                    </a>
                  </h6>
                </li>
              </ul>
              <div className="connect-input">
                <h4>CONNECT WITH US</h4>
                <div className="connect-inp">
                  <input type="text" placeholder="Enter Email Address" />
                  <button className="footer-connect-btn">Connect</button>
                </div>
              </div>
              <ul className="footer-social-links">
                <a
                  href="https://wa.me/+15488883355"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <li>
                    <i class="bx bxl-whatsapp"></i>
                  </li>
                </a>
                <li>
                  <i class="bx bxl-facebook-circle"></i>
                </li>
                <li>
                  <i class="bx bxl-instagram"></i>
                </li>
                <li>
                  <img src={x} alt="X" />
                </li>
              </ul>
            </Col>
          </Row>
        </div>
        <div className="footer-bottom">
          <p className="copy-text">
            {new Date().getFullYear()} &copy; Fish2Shark Inc. | All Rights
            Reserved <span>&#x2022;</span>{" "}
            <Link to="/legal">Terms and Conditions</Link>
          </p>
        </div>
      </footer>
      <RequestCallback
        isOpen={modal}
        toggle={toggle}
        title="Request a call"
        message="I want to know more about your company!"
      />
    </>
  );
}

export default Footer;
