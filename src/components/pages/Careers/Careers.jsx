import React, { useEffect } from "react";
import { Row, Col } from "reactstrap";
import "./Careers.css";
import Breadcrumbs from "../Common/Breadcrumbs";
import Consulting from "../Common/Consulting";

// Image Imports

import careersImg from "../../../images/carr.jpg";

// End of Image Imports

function Careers() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `Careers - Fish2Shark - Canada's Favourite Marketing Agency | The Ultimate Business Solution for your Dream Business | Fish2Shark Inc., Ontario, CA`;
  }, []);
  const careersList = [
    {
      title: "Graphic Designer Intern",
      location: "Work from Home",
      skills: "Premier Pro, Canva",
    },
    {
      title: "Admin Intern",
      location: "Work from Home",
      skills: "Management",
    },
    {
      title: "Sales Manager",
      location: "Work from Home",
      skills: "Sales & Marketing Management",
    },
  ];
  return (
    <section className="careers-wrapper common-wrapper">
      <Breadcrumbs name="Careers" />
      <div className="container">
        <div className="careers-header">
          <Row>
            <Col sm="12" lg="6" md="6">
              <h6>The perfect start to your career</h6>
              <h4>
                Get <span>Paid Internships</span> to kickstart your <span>career</span>
              </h4>
              <h5>
                North America's Favourite Marketing and Advertising Agency
              </h5>
              <p>
                We offer paid interships to aspiring individuals who are just
                kickstarting their career where they can work from the comfort
                of their homes. Start your career with us for exponential growth
                and make a difference in the world of marketing.
              </p>
              <div className="resumes-email">
                <i class="bx bx-mail-send"></i>
                <h5>
                  Send your resumes at <span>biz@fish2shark.com</span> to apply
                  for the internship
                </h5>
              </div>
            </Col>
            <Col sm="12" lg="6" md="6">
              <div className="intern-banner">
                <img src={careersImg} alt="Careers" />
              </div>
            </Col>
          </Row>
        </div>
        <h3>Available Job Roles</h3>
        <div className="careers-item-wrap">
          {careersList.map((item) => {
            return (
              <div className="carr-item">
                <h4>{item.title}</h4>
                <h6>{item.location}</h6>
                <h5>
                  <i class="bx bx-laptop"></i>
                  Skills Required
                </h5>
                <p>{item.skills}</p>
              </div>
            );
          })}
        </div>
        <Consulting />
      </div>
    </section>
  );
}

export default Careers;
