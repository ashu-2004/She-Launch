import React from "react";
import { FaTwitter } from "react-icons/fa";
import { FaFacebookSquare } from "react-icons/fa";
import { SiInstagram } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";

const Footer = () => {
  return (
    <div>
      {/* Footer */}
      <footer
        className="footer text-white shadow-lg"
        style={{ backgroundColor: "#232947", fontSize: "14px", color: "white" }}
      >
        {/* Footer Top Content */}
        <div className="container pt-5 text-white">
          <div className="row gy-4">
            {/* About */}
            <div className="col-lg-4 col-md-6">
              <a
                href="/"
                className="d-flex align-items-center text-white text-decoration-none mb-2"
              >
                <span className="fs-4 fw-bold">SheLaunch</span>
              </a>
              <div>
                <p className="mb-1 text-white">
                  {" "}
                  A platform empowering women to launch <br />
                  their dreams.
                </p>

                <p className="text-white">
                  <strong>Email:</strong> info@example.com
                </p>
              </div>
            </div>

            {/* Useful Links */}
            <div className="col-lg-2 col-md-3">
              <h4 className="text-white">Useful Links</h4>
              <ul className="list-unstyled">
                <li>
                  <i className="bi bi-chevron-right"></i>{" "}
                  <a href="#" className="text-white text-decoration-none">
                    Home
                  </a>
                </li>
                <li>
                  <i className="bi bi-chevron-right"></i>{" "}
                  <a href="#" className="text-white text-decoration-none">
                    About us
                  </a>
                </li>
                <li>
                  <i className="bi bi-chevron-right"></i>{" "}
                  <a href="#" className="text-white text-decoration-none">
                    Services
                  </a>
                </li>
                <li>
                  <i className="bi bi-chevron-right"></i>{" "}
                  <a href="#" className="text-white text-decoration-none">
                    Terms of service
                  </a>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div className="col-lg-2 col-md-3">
              <h4 className="text-white">Our Services</h4>
              <ul className="list-unstyled">
                <li>
                  <i className="bi bi-chevron-right"></i>{" "}
                  <a href="#" className="text-white text-decoration-none">
                    Web Design
                  </a>
                </li>
                <li>
                  <i className="bi bi-chevron-right"></i>{" "}
                  <a href="#" className="text-white text-decoration-none">
                    Web Development
                  </a>
                </li>
                <li>
                  <i className="bi bi-chevron-right"></i>{" "}
                  <a href="#" className="text-white text-decoration-none">
                    Product Management
                  </a>
                </li>
                <li>
                  <i className="bi bi-chevron-right"></i>{" "}
                  <a href="#" className="text-white text-decoration-none">
                    Marketing
                  </a>
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div className="col-lg-4 col-md-12">
              <h4 className="text-white">Follow Us</h4>
              <p className="text-white">
                Cras fermentum odio eu feugiat lide par naso tierra videa magna
                derita valies
              </p>
              <div className="d-flex">
                {[FaTwitter, FaFacebookSquare, SiInstagram, FaLinkedin].map(
                  (Icon, i) => (
                    <a
                      href="#"
                      key={i}
                      className="d-flex align-items-center justify-content-center me-2 text-white"
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        border: "1px solid #999",
                        fontSize: "20px",
                        // color: "#555",
                        transition: "0.3s",
                      }}
                    >
                      <Icon />
                    </a>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="container text-center mt-4 pt-4 border-top">
          <p className="mb-1 text-white">
            © <strong className="px-1">SheLaunch</strong> All Rights Reserved
          </p>
          <div className="credits text-white" style={{ fontSize: "13px" }}>
            Designed by <a href="https://bootstrapmade.com/">BootstrapMade</a>{" "}
            &nbsp;|&nbsp; Distributed by{" "}
            <a href="https://themewagon.com">ThemeWagon</a>
          </div>
          <br />
        </div>
      </footer>
    </div>
  );
};

export default Footer;
