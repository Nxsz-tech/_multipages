import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

import uniLogo from "../assets/มหาลัย.jpg";

export default function Footer() {
  const logo = uniLogo;

  return (
    <footer className="bg-light border-top py-3 mt-auto">
      <div className="container d-flex align-items-center justify-content-center gap-3">

        <img
          src={logo}
          alt="university logo"
          style={{ height: "50px", width: "50px", objectFit: "contain" }}
        />

        <p className="mb-0">
          <strong>ติดต่อมหาลัยศรีปทุม</strong> |{" "}
          <a
            href="https://web.facebook.com/SPUsripatumuniversity"
            target="_blank"
            rel="noopener noreferrer"
            className="text-decoration-none text-primary"
          >
            เยี่ยมชม Facebook มหาวิทยาลัย
          </a>
        </p>
      </div>
    </footer>
  );
}
