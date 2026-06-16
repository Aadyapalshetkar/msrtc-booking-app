import './PopularRoutes.css';
import { ArrowRight, Star } from 'lucide-react';

const routes = [
  { id: 1, from: 'Mumbai', to: 'Pune', price: '₹ 450', type: 'Shivneri', time: '2h 30m', rating: 4.8, bentoClass: 'bento-large' },
  { id: 2, from: 'Pune', to: 'Nashik', price: '₹ 380', type: 'Shivshahi', time: '4h 15m', rating: 4.5, bentoClass: 'bento-medium' },
  { id: 3, from: 'Mumbai', to: 'Goa', price: '₹ 1200', type: 'Shivneri', time: '12h 00m', rating: 4.7, bentoClass: 'bento-tall' },
  { id: 4, from: 'Nagpur', to: 'Pune', price: '₹ 850', type: 'Shivshahi', time: '10h 30m', rating: 4.6, bentoClass: 'bento-small' },
];

const PopularRoutes = () => {
  return (
    <section className="routes-section">
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Popular Routes</h2>
            <p className="section-subtitle">Discover the most frequently traveled routes across Maharashtra</p>
          </div>
          <button className="btn btn-secondary">View All Routes</button>
        </div>

        <div className="routes-bento-grid">
          {routes.map((route) => (
            <div key={route.id} className={`route-card card ${route.bentoClass}`}>
              <div className="route-card-header">
                <span className="bus-type">{route.type}</span>
                <div className="route-rating">
                  <Star size={14} className="star-icon" fill="#f59e0b" color="#f59e0b" />
                  <span>{route.rating}</span>
                </div>
              </div>
              
              <div className="route-locations">
                <div className="location">
                  <span className="city-name">{route.from}</span>
                </div>
                <div className="route-arrow">
                  <div className="line"></div>
                  <ArrowRight size={18} className="arrow-icon text-primary" />
                  <span className="duration">{route.time}</span>
                </div>
                <div className="location text-right">
                  <span className="city-name">{route.to}</span>
                </div>
              </div>

              <div className="route-footer">
                <div className="price-info">
                  <span className="price-label">Starting from</span>
                  <span className="price-value">{route.price}</span>
                </div>
                <button className="btn btn-primary btn-sm">Book Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularRoutes;
