import React from "react";
import { Link } from "react-router-dom";

// Image Imports

import consulting from "../../../images/consulting.gif";

// End of Image Imports

function Consulting() {
  return (
    <div className="consulting-wrap">
      <div className="cw-left">
        <img src={consulting} alt="Consulting" />
        <h4>
          Get <span>Business Consulting</span> worth CA$ 49 for{" "}
          <span>absolutely free!</span>
        </h4>
        <h5>
          We offer you free consulting for a limited period of time to start
          your dream business. Grab the opportunity now!
        </h5>
      </div>
      <Link to="/contact">
        <button className="consult-btn">
          <i class="bx bx-conversation"></i>
          Get Free Consulting
        </button>
      </Link>
    </div>
  );
}

export default Consulting;
