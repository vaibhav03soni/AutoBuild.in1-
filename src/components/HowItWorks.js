import React from 'react';
import '../styles/HowItWorks.css';

const steps = [
  { number: '01', title: 'Register', desc: 'Create your account and complete a simple KYC process.' },
  { number: '02', title: 'Browse', desc: 'Find your perfect vehicle from thousands of verified listings.' },
  { number: '03', title: 'Bid & Win', desc: 'Join live auctions and place your bids or set auto-bid.' },
];

const HowItWorks = () => {
  return (
    <section className="how-it-works">
      <div className="container">
        <div className="section-header">
          <h2>How It Works</h2>
          <p>Buying your dream car is now easier than ever.</p>
        </div>
        <div className="steps-container">
          {steps.map((step, index) => (
            <div className="step-item" key={index}>
              <div className="step-number">{step.number}</div>
              <div className="step-info">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
