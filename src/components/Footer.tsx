import './Footer.css';
import { BusFront, Globe, MessageCircle, Share2, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col brand-col">
            <div className="logo-text">
              <span className="logo-title text-white">MSRTC</span>
            </div>
            <p className="footer-description">
              Maharashtra State Road Transport Corporation is the state-owned bus service of Maharashtra, 
              connecting every corner of the state and neighboring regions.
            </p>
            <div className="social-links">
              <a href="#" className="social-link"><Globe size={20} /></a>
              <a href="#" className="social-link"><MessageCircle size={20} /></a>
              <a href="#" className="social-link"><Share2 size={20} /></a>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#">About MSRTC</a></li>
              <li><a href="#">Bus Timetable</a></li>
              <li><a href="#">Ticket Booking</a></li>
              <li><a href="#">Cancel Ticket</a></li>
              <li><a href="#">Tenders</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Support</h4>
            <ul className="footer-links">
              <li><a href="#">FAQs</a></li>
              <li><a href="#">Terms & Conditions</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Grievance Redressal</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Contact Us</h4>
            <ul className="contact-info">
              <li>
                <MapPin size={18} className="contact-icon" />
                <span>MSRTC Central Office, Maharashtra Vahatuk Bhavan, Dr. Anandrao Nair Marg, Mumbai - 400008</span>
              </li>
              <li>
                <Phone size={18} className="contact-icon" />
                <span>1800 22 1250 (Toll Free)</span>
              </li>
              <li>
                <Mail size={18} className="contact-icon" />
                <span>msrtchelpdesk@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Maharashtra State Road Transport Corporation. All rights reserved.</p>
          <p>Designed for improved user experience.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
