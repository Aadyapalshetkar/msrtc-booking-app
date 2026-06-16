import { useState } from 'react';
import './Header.css';
import { BusFront, User, Menu, X, HelpCircle, Phone } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header glass">
      <div className="container header-content">
        <a href="/" className="logo">
          <div className="logo-icon-wrapper">
            <BusFront size={28} className="logo-icon" />
          </div>
          <div className="logo-text">
            <span className="logo-title">MSRTC Booking</span>
            <span className="logo-subtitle">Maharashtra State Road Transport</span>
          </div>
        </a>

        <nav className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          <a href="/" className="nav-link">Home</a>
          <a href="/routes" className="nav-link">Routes</a>
          <a href="/faq" className="nav-link"><HelpCircle size={18} /> FAQ</a>
          <a href="/contact" className="nav-link"><Phone size={18} /> Contact</a>
        </nav>

        <div className="header-actions">
          <button className="btn btn-secondary login-btn">
            <User size={18} />
            <span>Login / Register</span>
          </button>
          
          <button 
            className="mobile-menu-btn" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
