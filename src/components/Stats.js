import React from 'react';
import '../styles/PremiumLanding.css';

const Stats = () => {
  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-number">50K+</div>
            <div className="stat-label">Verified Cars</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">1.2M+</div>
            <div className="stat-label">Active Bidders</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">15K+</div>
            <div className="stat-label">Live Auctions</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">4.9/5</div>
            <div className="stat-label">Trustpilot Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
