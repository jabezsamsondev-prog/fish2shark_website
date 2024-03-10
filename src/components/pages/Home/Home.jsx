import React, { useEffect } from "react";
import { Row, Col } from "reactstrap";
import { Link } from "react-router-dom";
import "./Home.css";

// Image Imports

import aboutHome from "../../../images/about-home.svg";
import wcu_afford from "../../../images/wcu_afford.svg";
import wcu_professionals from "../../../images/wcu_professionals.svg";
import wcu_customized from "../../../images/wcu_customized.svg";
import wcu_customer from "../../../images/wcu_customer.svg";
import consulting from "../../../images/consulting.gif";

// End of Image Imports

function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `Fish2Shark - Ontorio's Favourite Marketing Agency | The Ultimate Business Solution for your Dream Business | Fish2Shark Inc., Ontario, CA`;
  }, []);

  const services = [
    {
      name: "Design, Direction & Distribution of Flyers",
      iconName: "book-content",
      desc: `The heart of business is marketing and that is
      where our part comes where we can design a
      eye-catching flyer for you, print and distribute
      in bulk as per your needs to your target audience.`,
    },
    {
      name: "Content Creation, Product Shoot & Videography",
      iconName: "camera-movie",
      desc: `A brilliant video can get the attention of a
      potential customer very quickly as psychology
      suggests. We offer product Photography,
      Videography and we also create content for marketing videos.`,
    },
    {
      name: "Marketing Campaign Jingles and Podcast Ads",
      iconName: "music",
      desc: `A catchy jingle of any brand tend to reverberate
      in our ears making an impact. We can compose a fitting Jingle 
      for your brand your audience will love bringing prominence to your business.`,
    },
  ];

  const wcu = [
    {
      title: "Affordable Pricing",
      imgURL: wcu_afford,
      desc: `Our prices are always competitive in the market as we know how
      hard it is to build a business and we value your dreams. Keeping our 
      prices affordable and not compromising on the quality of the service 
      is our key.`,
    },
    {
      title: "Experienced Professionals",
      imgURL: wcu_professionals,
      desc: `We have experienced professional sales people to take your brand
      to the masses. They will do your job while you sit back and
      relax reaping the benefits of our campaign making your
      experience hassle-free.`,
    },
    {
      title: "Customized Solutions",
      imgURL: wcu_customized,
      desc: `The best services are always customized precisely complimenting
      your business needs. We can provide you highly customized
      service ranging from strategies, plans and course of action to
      reach the target.`,
    },
    {
      title: "Customer-Centric Approach",
      imgURL: wcu_customer,
      desc: `We always adhere to a customer-centric approach in which we understand your requirement and propose our solutions accordingly for the best experience possible.`,
    },
  ];

  return (
    <main>
      <section className="home-wrapper">
        <div className="container text-content">
          <h1>
            The<span className="underline">Ultimate Marketing Solution</span>
            <br />
            for your business in<span>Ontario</span>
          </h1>
          <h6>
            Fish2Shark is the only end-to-end marketing solution you will ever
            need for your business in Ontorio, Canada. We offer premium
            marketing services across the province to achieve maximum customer
            acquistion. As the name suggests, we are focused to transform your
            business to become a shark in the market, propelling you ahead of
            all competition.
          </h6>
          <div className="hero-cta-wrap">
            <input
              type="email"
              className="hero-email-input"
              placeholder="Enter your Email Address"
            />
            <button className="hero-cta-btn">Let's Connect</button>
          </div>
        </div>
        {/* Services */}
        <section className="services-wrap section-wrapper">
          <div className="container">
            <Row>
              <Col sm="12" lg="3" md="3">
                <div className="serv-left">
                  <h2>
                    <span>Our</span> Services
                  </h2>
                  <Link to="/services">
                    <button className="view-service-btn">
                      View All Services
                      <i class="bx bxs-right-arrow-alt"></i>
                    </button>
                  </Link>
                </div>
              </Col>
              <Col sm="12" lg="9" md="9">
                <div className="serv-right">
                  <div className="serv-item-wrap">
                    <Row>
                      {services.map((item) => {
                        return (
                          <Col sm="12" lg="4" md="6">
                            <Link to="services">
                              <div className="serv-item">
                                <div className="serv-front">
                                  <h4>{item.name}</h4>
                                  <box-icon
                                    name={item.iconName}
                                    color="#1a2134"
                                    type="regular"
                                  ></box-icon>
                                </div>
                                {/* <div className="serv-back">
                                <p>{item.desc}</p>
                              </div> */}
                                <i class="bx bx-right-arrow-alt arrow-cta"></i>
                              </div>
                            </Link>
                          </Col>
                        );
                      })}
                    </Row>
                  </div>
                </div>
              </Col>
            </Row>
          </div>
        </section>
      </section>
      {/* Consulting */}
      <section className="home-consulting-wrap">
        <div className="container">
          <div className="cw-left">
            <img src={consulting} alt="Consulting" />
            <div>
              <h4>
                Get <span>Business Consulting</span> worth CA$ 49 for{" "}
                <span>absolutely free!</span>
              </h4>
              <h5>
                We offer you free consulting for a limited period of time to
                start your dream business. Grab the opportunity now!
              </h5>
            </div>
          </div>
          <Link to="/contact">
            <button className="consult-btn">
              <i class="bx bx-conversation"></i>
              Get Free Consulting
            </button>
          </Link>
        </div>
      </section>
      {/* About */}
      <section className="about-wrap section-wrapper">
        <div className="container">
          <Row>
            <Col
              sm="12"
              lg="6"
              md="6"
              className="d-flex align-items-center justify-content-center"
            >
              <img src={aboutHome} alt="About" />
            </Col>
            <Col sm="12" lg="6" md="6">
              <h6>Our Story</h6>
              <h2>
                About <span>Us</span>
              </h2>
              <p>
                As a cohesive unit, Fish2Shark was initiated in Ontario, Canada
                with an intention to provide the ultimate marketing solution in
                this province. Our prime goal is to make a early-bird startup
                survive the competiton which aptly describes our name, taking a
                fish in the world of business and making them a shark to stand
                out amongst their competitors. We research and devise a
                strategic approach customized according to your business needs.
                We offer a wide variety of service in Ontario ranging from
                Consulting, Content Creation, Product Shoot, Videography, Custom
                Designed Flyers and many more. We provide a hassle-free
                end-to-end service and an experience you will love!
              </p>
              <Link to="/about">
                <button className="section-btn">
                  Know More
                  <i class="bx bxs-right-arrow-alt"></i>
                </button>
              </Link>
            </Col>
          </Row>
        </div>
      </section>
      {/* Why Choose Us */}
      <section className="why-choose-us-wrap section-wrapper">
        <div className="container">
          <h2>
            Why Choose <span>Us</span>
          </h2>
          <p>
            We at Fish2Shark are focused to provide the best service out there
            with customized marketing solutions along with free consulting and
            support long-term. We stand out in offering you an All-In-One
            service ranging from plans, strategy, design, content creation,
            videography and photography at an affordable cost making us the
            ultimate marketing solution for your dream business.
          </p>
          <div className="wcu-item-wrap">
            <Row>
              {wcu.map((item) => {
                return (
                  <Col sm="12" lg="3" md="6">
                    <div className="wcu-item">
                      <div className="wcu-img">
                        <img src={item.imgURL} alt="Affordable" />
                      </div>
                      <h5>{item.title}</h5>
                      <div className="wcu-back">
                        <h6>{item.desc}</h6>
                      </div>
                    </div>
                  </Col>
                );
              })}
            </Row>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
