import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h3>Consultix Technologies</h3>
          <p>
            Smart, scalable IT solutions that improve security, efficiency, and measurable business outcomes.
          </p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li>
              <Link to="/services">Services</Link>
            </li>
            <li>
              <Link to="/products">Products</Link>
            </li>
            <li>
              <Link to="/careers">Careers</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4>Reach Us</h4>
          <p>consultixtech@gmail.com</p>
          <p>1-800-TECH-HELP</p>
          <p>123 Enterprise Avenue, Your City</p>
        </div>
        <div>
          <h4>Social</h4>
          <div className="social-links">
            <a href="#" aria-label="LinkedIn">
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
            <a href="#" aria-label="Twitter">
              <i className="fa-brands fa-x-twitter"></i>
            </a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">Copyright © Consultix Technologies</div>
    </footer>
  );
}
