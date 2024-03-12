import React from "react";

function FloatingMenu() {
  return (
    <section className="floating-menu">
      <ul>
        <a
          href="https://wa.me/+15488883355"
          target="_blank"
          rel="noreferrer noopener"
        >
          <li data-content="WhatApp">
            <i class="bx bxl-whatsapp"></i>
          </li>
        </a>
        <a href="tel:+15488883355" rel="noreferrer noopener">
          <li data-content="Call">
            <i class="bx bxs-phone"></i>
          </li>
        </a>
        <a href="mailto:biz@fish2shark.com" rel="noreferrer noopener">
          <li data-content="Email">
            <i class="bx bx-envelope"></i>
          </li>
        </a>
      </ul>
    </section>
  );
}

export default FloatingMenu;
