import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './HeroSection.css';
import { MapPin, Calendar, Users, ArrowRightLeft, Search } from 'lucide-react';

const HeroSection = () => {
  const [tripType, setTripType] = useState('one-way');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!from || !to) return;
    navigate(`/search?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`);
  };

  return (
    <section className="hero-section">
      <div className="hero-background"></div>
      
      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <h1 className="hero-title">
            Book Your Journey <br/>With <span className="text-primary">MSRTC</span>
          </h1>
          <p className="hero-subtitle">
            Experience safe, reliable, and comfortable travel across Maharashtra. 
            Check live seat availability, schedules, and fares.
          </p>
        </div>

        <div className="search-widget card animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="widget-header">
            <button 
              className={`widget-tab ${tripType === 'one-way' ? 'active' : ''}`}
              onClick={() => setTripType('one-way')}
            >
              One Way
            </button>
            <button 
              className={`widget-tab ${tripType === 'round-trip' ? 'active' : ''}`}
              onClick={() => setTripType('round-trip')}
            >
              Round Trip
            </button>
          </div>

          <div className="widget-body">
            <div className="locations-wrapper">
              <div className="input-group location-input">
                <label className="input-label">From</label>
                <div className="input-icon-wrapper">
                  <MapPin className="input-icon text-primary" size={20} />
                  <input 
                    type="text" 
                    className="input-field" 
                    placeholder="Leaving from..." 
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                  />
                </div>
              </div>

              <button className="swap-btn" onClick={() => {
                const temp = from;
                setFrom(to);
                setTo(temp);
              }}>
                <ArrowRightLeft size={20} />
              </button>

              <div className="input-group location-input">
                <label className="input-label">To</label>
                <div className="input-icon-wrapper">
                  <MapPin className="input-icon text-primary" size={20} />
                  <input 
                    type="text" 
                    className="input-field" 
                    placeholder="Going to..." 
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="details-wrapper">
              <div className="input-group">
                <label className="input-label">Journey Date</label>
                <div className="input-icon-wrapper">
                  <Calendar className="input-icon text-primary" size={20} />
                  <input type="date" className="input-field" />
                </div>
              </div>

              {tripType === 'round-trip' && (
                <div className="input-group">
                  <label className="input-label">Return Date</label>
                  <div className="input-icon-wrapper">
                    <Calendar className="input-icon text-primary" size={20} />
                    <input type="date" className="input-field" />
                  </div>
                </div>
              )}

              <div className="input-group">
                <label className="input-label">Passengers</label>
                <div className="input-icon-wrapper">
                  <Users className="input-icon text-primary" size={20} />
                  <select className="input-field">
                    <option>1 Passenger</option>
                    <option>2 Passengers</option>
                    <option>3 Passengers</option>
                    <option>4 Passengers</option>
                  </select>
                </div>
              </div>
            </div>

            <button className="btn btn-primary search-btn" onClick={handleSearch}>
              <Search size={20} />
              <span>Search Buses</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
