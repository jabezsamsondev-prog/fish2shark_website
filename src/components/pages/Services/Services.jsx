import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Row, Col } from "reactstrap";
import Breadcrumbs from "../Common/Breadcrumbs";
import Consulting from "../Common/Consulting";
import "./Services.css";

function Services() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `Our Services - Fish2Shark - Ontorio's Favourite Marketing Agency | The Ultimate Business Solution for your Dream Business | Fish2Shark Inc., Ontario, CA`;
  }, []);

  const servicesList = [
    {
      title: "Adveristing Flyers",
      subtitle: "Design, Direction and Distribution",
      iconName: "book-content",
      categories: [
        {
          type: "300 Flyers",
          price: "CA$ 499",
        },
        {
          type: "500 Flyers",
          price: "CA$ 599",
        },
        {
          type: "1000 Flyers",
          price: "CA$ 799",
        },
        {
          type: "More than 1000 Flyers",
          price: false,
        },
      ],
    },
    {
      title: "Content Creation",
      subtitle: "Scripting, Shooting and Post Production",
      iconName: "video-recording",
      categories: [
        {
          type: "Video Advertisement",
          price: "CA$ 999",
        },
        {
          type: "Product Photoshoot",
          price: "CA$ 250",
        },
        {
          type: "For Enquiry",
          price: false,
        },
      ],
    },
    {
      title: "Jingle/Song for your business",
      subtitle: "Composing, Recording, Mixing/Mastering and Publishing",
      iconName: "music",
      categories: [
        {
          type: "Composing Jingle",
          price: "CA$ 499",
        },
        {
          type: "Video Shoot for Jingle",
          price: "CA$ 999",
        },
        {
          type: "For Enquiry",
          price: false,
        },
      ],
    },
    {
      title: "Sales and Marketing Workshops",
      subtitle: "Event Planning, Execution and Management",
      iconName: "bar-chart-square",
      categories: [
        {
          type: "Workshop",
          price: "CA$ 499",
        },
        {
          type: "For Enquiry",
          price: false,
        },
      ],
    },
    {
      title: "Lead Generation",
      subtitle: "Ads to target audience using Data-Driven Approach",
      iconName: "network-chart",
      categories: [
        {
          type: "100 Potential Leads",
          price: "CA$ 499",
        },
        {
          type: "200 Potential Leads",
          price: "CA$ 849",
        },
        {
          type: "300 Potential Leads",
          price: "CA$ 1099",
        },
        {
          type: "More than 300 Leads",
          price: false,
        },
      ],
    },
    {
      title: "Fractional Hiring",
      subtitle: "Hire a fractional Professional for a day",
      iconName: "briefcase",
      categories: [
        {
          type: "Sales Professional",
          price: "CA$ 199 / 5 hours",
        },
        {
          type: "For Enquiry",
          price: false,
        },
      ],
    },
    {
      title: "Podcast and Live Radio",
      subtitle: "Record Podcast Session and Publish",
      iconName: "podcast",
      categories: [
        {
          type: "Domain and Hosting",
          price: "CA$ 49 / per session",
        },
        {
          type: "Publising",
          price: "CA$ 199",
        },
        {
          type: "For Enquiry",
          price: false,
        },
      ],
    },
    {
      title: "Website Development",
      subtitle: "Building a website for your business",
      iconName: "code-alt",
      categories: [
        {
          type: "Podcast",
          price: "CA$ 49 / 2 years",
        },
        {
          type: "Content / Design / Development",
          price: "CA$ 599",
        },
        {
          type: "Maintenance",
          price: "Free for first 3 months",
        },
        {
          type: "For Enquiry",
          price: false,
        },
      ],
    },
  ];

  return (
    <section className="services-wrapper common-wrapper section-wrapper">
      <Breadcrumbs name="Services" />
      <div className="container">
        <div className="serv-header common-header">
          <h6>What we offer</h6>
          <h2>
            Our <span>Services</span>
          </h2>
          <p>
            We offer premium customized marketing solutions for your dream
            business at affordable costs and an hassle-free experience to make
            your money's worth. We have an entire package of solutions which
            cater to your business needs making you not worry for anything. Our
            services are precisely formulated with practical strategies and
            curation to ace through the competition and stand out in the market.
            Choose from our variety of services and experience the difference!
          </p>
        </div>
        <Consulting />
        <div className="services-list-wrap">
          <Row>
            {servicesList.map((item) => {
              return (
                <Col sm="12" lg="4" md="6">
                  <div className="serv-list-item">
                    <div className="serv-list-head">
                      <div className="serv-icon">
                        <i class={`bx bx-${item.iconName}`}></i>
                      </div>
                      <div>
                        <h3>{item.title}</h3>
                        <h4>{item.subtitle}</h4>
                      </div>
                    </div>
                    <div className="serv-list-content">
                      {item.categories.map((category) => {
                        return (
                          <div className="sr-rt-item">
                            <h5>{category.type}</h5>
                            <h4>
                              {category.price}
                              {category.price === false ? (
                                <Link to="/contact">Contact Us</Link>
                              ) : null}
                            </h4>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </Col>
              );
            })}
          </Row>
        </div>
      </div>
    </section>
  );
}

export default Services;
