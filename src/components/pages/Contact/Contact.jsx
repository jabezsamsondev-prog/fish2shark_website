import React, { useState, useEffect } from "react";
import moment from "moment";
import toast from "react-hot-toast";
import { Row, Col } from "reactstrap";
import "./Contact.css";
import Breadcrumbs from "../Common/Breadcrumbs";

// Image Imports

import contactImg from "../../../images/contactImg.jpg";
import whatsappIcon from "../../../images/whatsapp.svg";

// End of Image Imports

const initialValues = {
  full_name: "",
  phone_number: "",
  email: "",
  message: "",
  timestamp: "",
};

function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `Contact Us - Fish2Shark - Canada's Favourite Marketing Agency | The Ultimate Business Solution for your Dream Business | Fish2Shark Inc., Ontario, CA`;
  }, []);

  // Initial Values
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [values, setValues] = useState(initialValues);

  const { full_name, phone_number, email, message, timestamp } = values;

  const handleChange = (event) => {
    const { target } = event;
    const { name, value } = target;
    event.persist();

    setValues({ ...values, [name]: value });
  };

  const onChangeNumber = (e, type) => {
    const re = /^[0-9\b]+$/;

    if (e.target.value === "" || re.test(e.target.value)) {
      // Allow only numbers in textbox
      var num = String(e.target.value);
      setValues({
        ...values,
        [e.target.name]: num,
      });
    }
  };

  const validateEmail = (email) => {
    const re =
      /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(email);
  };

  const submitHandler = (e) => {
    e.preventDefault();
    if (full_name === "") {
      return toast.error("Please let us know your name");
    }
    if (phone_number === "") {
      return toast.error("Please give us your contact number");
    }
    if (email === "") {
      return toast.error("Please give us your email", {
        id: "email",
      });
    } else if (!validateEmail(email)) {
      return toast.error("Seems like an invalid email", {
        id: "email",
      });
    }
    if (message === "") {
      return toast.error("Please enter your message");
    }
    const data = new FormData();
    data.append("Name", data[full_name]);
    data.append("Contact", data[phone_number]);
    data.append("Email", data[email]);
    data.append("Message", data[message]);
    data.append("Timestamp", data[timestamp]);

    const form = document.getElementById("contact_form");

    setLoading(true);
    fetch(form.action, {
      method: "POST",
      body: new FormData(document.getElementById("contact_form")),
    })
      .then((response) => response.json())
      .then(async () => {
        setValues(initialValues);
        setLoading(false);
        setSuccess(!success);
      });
  };

  return (
    <section className="contact-wrapper common-wrapper">
      <Breadcrumbs name="Contact us" />
      <div className="container">
        <Row>
          <Col sm="12" lg="7" md="7">
            <div className="contact-header common-header">
              <h6>Success is just one click away</h6>
              <h2>
                Connect with <span>Us</span>
              </h2>
            </div>
            <div className="contact-info-item-wrap">
              <Row>
                <Col sm="12" lg="6" md="6">
                  <div className="contact-info-item">
                    <i class="bx bxs-phone"></i>
                    <h5>Call us</h5>
                    <h4>+1 (548) 888-3355</h4>
                  </div>
                </Col>
                <Col sm="12" lg="6" md="6">
                  <div className="contact-info-item">
                    <i class="bx bxs-envelope"></i>
                    <h5>Email us</h5>
                    <h4>biz@fish2shark.com</h4>
                  </div>
                </Col>
                <Col sm="12" lg="6" md="6">
                  <div className="contact-info-item">
                    <img src={whatsappIcon} alt="WhatsApp" />
                    <h5>WhatsApp</h5>
                    <h4>+1 (548) 888-3355</h4>
                  </div>
                </Col>
                <Col sm="12" lg="6" md="6">
                  <div className="contact-info-item">
                    <i class="bx bxs-map"></i>
                    <h5>Locate us</h5>
                    <h4>
                      99, Pond Mills Road, London, <br /> Ontario, Canada N5Z
                      0B4
                    </h4>
                  </div>
                </Col>
              </Row>
            </div>
          </Col>
          <Col sm="12" lg="5" md="5">
            <div className="contact-right-img">
              <img src={contactImg} alt="Contact" />
            </div>
            {success ? (
              <div className="success-wrap">
                <i class="bx bx-check"></i>
                We received your message. We will contact you shortly!
              </div>
            ) : null}
            {/* <div className="contact-form-wrap">
              <form
                id="contact_form"
                action="https://sheetdb.io/api/v1/8sidz5qcnzfp0"
                name="contact_form"
                className="contact-form"
                method="POST"
                onSubmit={submitHandler}
              >
                <div className="contact-input">
                  <label htmlFor="full_name">Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your Full Name"
                    id="full_name"
                    name="full_name"
                    value={full_name}
                    onChange={handleChange}
                  />
                </div>
                <div className="contact-input">
                  <label htmlFor="phone_number">Contact Number</label>
                  <input
                    type="text"
                    placeholder="Enter your Mobile Number"
                    id="phone_number"
                    name="phone_number"
                    value={phone_number}
                    onChange={onChangeNumber}
                    maxLength="11"
                  />
                </div>
                <div className="contact-input">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    placeholder="Enter your Email Address"
                    id="email"
                    name="email"
                    value={email}
                    onChange={handleChange}
                  />
                </div>
                <div className="contact-input">
                  <label htmlFor="message">Message</label>
                  <textarea
                    type="text"
                    placeholder="Enter your Message here"
                    id="message"
                    rows="4"
                    cols="30"
                    name="message"
                    value={message}
                    onChange={handleChange}
                  ></textarea>
                </div>
                <div className="contact-input">
                  <input
                    hidden
                    type="text"
                    value={moment().format("DD-MM-YYYY hh:mm a")}
                    name="timestamp"
                    onChange={handleChange}
                  />
                </div>
                <button className="submit-form" type="submit">
                  <i class="bx bx-send"></i>
                  {loading ? "Connecting" : "Connect with us"}
                </button>
              </form>
            </div> */}
          </Col>
        </Row>
      </div>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2919.3913366940906!2d-81.2070557239968!3d42.970029471142716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882ef347d01531cf%3A0x5cb17a276e3a7b2e!2s99%20Pond%20Mills%20Rd%2C%20London%2C%20ON%20N5Z%203X3%2C%20Canada!5e0!3m2!1sen!2sin!4v1710269729541!5m2!1sen!2sin"
        width={"100%"}
        height={"350"}
        style={{ border: "0" }}
        allowfullscreen=""
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        title="Fish2Shark Location"
      ></iframe>
    </section>
  );
}

export default Contact;
