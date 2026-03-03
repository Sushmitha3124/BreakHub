
// src/components/Footer.jsx
import "./footer.css";

// ✅ IMPORT IMAGES FROM ASSETS
import phonepe from "../assets/phonepe-logo.png";
import gpay from "../assets/gpay-logo.png";
import paytm from "../assets/paytm-logo.png";
import upi from "../assets/upi-logo.png";

const Footer = () => {
  return (
    <footer className="footer">
      {/* TOP SECTION */}
      <div className="footer-top">
        <div className="footer-column">
          <h5>ABOUT</h5>
          <a href="#">Contact Us</a>
          <a href="#">About Us</a>
          <a href="#">Careers</a>
          <a href="#">Press</a>
          <a href="#">Corporate Information</a>
        </div>

        <div className="footer-column">
          <h5>OUR BAKERY</h5>
          <a href="#">BakeHub</a>
          <a href="#">Pastries</a>
          <a href="#">Cakes</a>
          <a href="#">Custom Orders</a>
        </div>

        <div className="footer-column">
          <h5>HELP</h5>
          <a href="#">Payments</a>
          <a href="#">Shipping</a>
          <a href="#">Cancellation & Returns</a>
          <a href="#">FAQ</a>
        </div>

        <div className="footer-column">
          <h5>POLICIES</h5>
          <a href="#">Return Policy</a>
          <a href="#">Terms Of Use</a>
          <a href="#">Privacy</a>
          <a href="#">Security</a>
        </div>

        <div className="footer-column address">
          <h5>REGISTERED OFFICE</h5>
          <p>
            BakeHub Pvt Ltd<br />
            Jayanagar, Bangalore<br />
            Karnataka, India<br />
            📞 +91 6361637459<br />
            ✉ support@bakehub.in
          </p>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div className="footer-bottom">
        <div className="footer-actions">
          <span>Become a Partner</span>
          <span>Gift Cards</span>
          <span>Help Center</span>
        </div>

        <div className="footer-copy">
          © 2026 BakeHub
        </div>

        <div className="footer-payments">
          <img src={phonepe} alt="PhonePe" />
          <img src={gpay} alt="Google Pay" />
          <img src={paytm} alt="Paytm" />
          <img src={upi} alt="UPI" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
