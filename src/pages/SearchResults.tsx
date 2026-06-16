import { useLocation } from 'react-router-dom';
import { ArrowRight, MapPin, Clock, Info } from 'lucide-react';
import './SearchResults.css';

const SearchResults = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const from = searchParams.get('from') || 'Unknown';
  const to = searchParams.get('to') || 'Unknown';

  // Mocking search logic: if the destination is a specific city, show direct buses, 
  // otherwise, show a transfer route to demonstrate the feature.
  const hasDirectBus = to.toLowerCase() !== 'solapur'; 

  return (
    <div className="search-results-page">
      <div className="search-header">
        <div className="container">
          <h1 className="search-title">
            {from} <ArrowRight className="inline-icon" /> {to}
          </h1>
          <p className="search-subtitle">Showing results for your journey</p>
        </div>
      </div>

      <div className="container results-container">
        {hasDirectBus ? (
          <div className="direct-buses">
            <h2 className="results-heading">Direct Buses Available</h2>
            <div className="bus-card card animate-fade-in">
              <div className="bus-info">
                <span className="bus-type shivneri">Shivneri (AC Seater)</span>
                <div className="time-info">
                  <div className="departure">
                    <span className="time">08:00 AM</span>
                    <span className="location">{from}</span>
                  </div>
                  <div className="duration-display">
                    <Clock size={16} />
                    <span>4h 30m</span>
                    <div className="line"></div>
                  </div>
                  <div className="arrival">
                    <span className="time">12:30 PM</span>
                    <span className="location">{to}</span>
                  </div>
                </div>
              </div>
              <div className="bus-action">
                <div className="price">₹ 650</div>
                <button className="btn btn-primary">Select Seats</button>
              </div>
            </div>
          </div>
        ) : (
          <div className="transfer-route animate-fade-in">
            <div className="info-banner glass">
              <Info size={24} className="text-primary" />
              <div>
                <strong>No direct buses available.</strong> 
                <p>We found a feasible transfer route to help you reach your destination comfortably.</p>
              </div>
            </div>

            <h2 className="results-heading">Recommended Transfer Route</h2>
            
            <div className="transfer-card card">
              <div className="transfer-segment">
                <div className="segment-indicator">
                  <div className="dot"></div>
                  <div className="vertical-line"></div>
                </div>
                <div className="segment-content">
                  <div className="segment-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                    <span className="bus-type shivshahi" style={{ marginBottom: 0 }}>Shivshahi - Leg 1</span>
                    <span className="leg-price" style={{ fontWeight: 800, fontSize: '1.25rem', color: '#1f2937' }}>₹ 450</span>
                  </div>
                  <div className="time-info">
                    <div className="departure">
                      <span className="time">09:00 AM</span>
                      <span className="location">{from}</span>
                    </div>
                    <div className="duration-display">
                      <Clock size={16} />
                      <span>3h 00m</span>
                    </div>
                    <div className="arrival">
                      <span className="time">12:00 PM</span>
                      <span className="location">Pune (Transfer City)</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="transfer-layover">
                <MapPin size={18} className="text-primary" />
                <span>Layover in Pune for 1h 30m. Switch to a connecting bus at Swargate Depot.</span>
              </div>

              <div className="transfer-segment">
                <div className="segment-indicator">
                  <div className="vertical-line"></div>
                  <div className="dot target"></div>
                </div>
                <div className="segment-content">
                  <div className="segment-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                    <span className="bus-type hirkani" style={{ marginBottom: 0 }}>Hirkani (Non-AC) - Leg 2</span>
                    <span className="leg-price" style={{ fontWeight: 800, fontSize: '1.25rem', color: '#1f2937' }}>₹ 530</span>
                  </div>
                  <div className="time-info">
                    <div className="departure">
                      <span className="time">01:30 PM</span>
                      <span className="location">Pune</span>
                    </div>
                    <div className="duration-display">
                      <Clock size={16} />
                      <span>5h 00m</span>
                    </div>
                    <div className="arrival">
                      <span className="time">06:30 PM</span>
                      <span className="location">{to}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="transfer-footer">
                <div className="total-info">
                  <span className="total-label">Total Duration: 9h 30m</span>
                  <span className="total-price">₹ 980 <small>for both legs</small></span>
                </div>
                <button className="btn btn-primary">Book Entire Route</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
