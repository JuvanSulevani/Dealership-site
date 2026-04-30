import { Link } from 'react-router-dom'
import { FiMapPin, FiPhone } from 'react-icons/fi'
import { FaInstagram, FaLinkedinIn, FaFacebookF } from 'react-icons/fa'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top container">
        <div className="footer__locations">
          <div className="footer__loc">
            <FiMapPin className="footer__loc-icon" />
            <span>123 Auto Drive, TORONTO, Ontario, M3J 2P7</span>
          </div>
          <div className="footer__loc">
            <FiMapPin className="footer__loc-icon" />
            <span>456 Motor Ave, LONDON, Ontario, N5Y 3M3</span>
          </div>
        </div>

        <div className="footer__grid">
          <div className="footer__col">
            <h4 className="footer__heading">About Us</h4>
            <p className="footer__about-text">
              Our commitment to customer satisfaction is unwavering. From our knowledgeable sales staff
              to our efficient finance department, we strive to make your car buying experience smooth and enjoyable.
            </p>
            <div className="footer__socials">
              <a href="#" aria-label="Instagram"><FaInstagram size={18} /></a>
              <a href="#" aria-label="LinkedIn"><FaLinkedinIn size={18} /></a>
              <a href="#" aria-label="Facebook"><FaFacebookF size={16} /></a>
            </div>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Company</h4>
            <ul className="footer__links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Book an Appointment</Link></li>
              <li><Link to="/inventory">Car Finder</Link></li>
              <li><Link to="/inventory">Browse Inventory</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Support</h4>
            <ul className="footer__links">
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/contact">Text Us</Link></li>
              <li><Link to="/directions">Directions</Link></li>
              <li><Link to="/finance">Financing</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Our Hours</h4>
            <div className="footer__hours">
              <div className="footer__hour-row">
                <span>MON — THU :</span>
                <span>10:00 AM — 6:00 PM</span>
              </div>
              <div className="footer__hour-row">
                <span>FRI — SAT :</span>
                <span>10:00 AM — 6:00 PM</span>
              </div>
              <div className="footer__hour-row">
                <span>Sunday :</span>
                <span>Closed</span>
              </div>
            </div>
            <div className="footer__phone">
              <FiPhone size={14} />
              <a href="tel:+14165551234">+1 416-555-1234</a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© 2026 Dream Drive Auto.</span>
          <span className="footer__sep">|</span>
          <Link to="/about">Privacy & Policy</Link>
          <span className="footer__sep">|</span>
          <span>Division Of Dream Drive Group</span>
        </div>
      </div>
    </footer>
  )
}
