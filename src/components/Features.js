import React from 'react';
import { ShieldCheck, Zap, BarChart3, Search, Clock, Wallet, History, Smartphone } from 'lucide-react';

const featureList = [
  { icon: ShieldCheck, title: '200-Point Inspection', desc: 'Every car undergoes a rigorous inspection by certified technicians.' },
  { icon: Zap, title: 'AI-Powered Auto Bidding', desc: 'Set your budget and let our smart AI bid for you automatically.' },
  { icon: BarChart3, title: 'Smart Pricing Analysis', desc: 'Get data-driven price recommendations and market trends.' },
  { icon: Search, title: 'Precision Filters', desc: 'Find your perfect car by model, fuel type, and price range.' },
  { icon: Clock, title: 'Real-time Live Auctions', desc: 'Experience the thrill of bidding with zero-latency updates.' },
  { icon: Wallet, title: 'Secure Escrow Payments', desc: 'Your money stays safe until you take delivery of your vehicle.' },
  { icon: History, title: 'Full Service History', desc: 'Access complete maintenance and accident records for every car.' },
  { icon: Smartphone, title: 'Premium Mobile App', desc: 'Manage your bids and auctions on the go with our dedicated app.' },
];

const Features = () => {
  return (
    <section style={{ padding: '80px 0', backgroundColor: '#ffffff' }} id="features-section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div style={{ color: '#854d0e', fontWeight: '800', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px' }}>
            Why Choose Us
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 36px)', fontWeight: '900', color: '#0f172a', letterSpacing: '-0.02em', marginBottom: '20px' }}>
            The Gold Standard in <span className="highlight" style={{ color: '#facc15' }}>Car Bidding</span>
          </h2>
          <p style={{ color: '#64748b', maxWidth: '640px', margin: '0 auto', fontSize: '1.125rem', fontWeight: '500' }}>
            We've built a platform that combines transparency, technology, and trust to revolutionize car buying.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px'
        }} className="features-grid">
          {featureList.map((feature, index) => (
            <div key={index} style={{
              padding: '32px',
              borderRadius: '24px',
              backgroundColor: '#f8fafc',
              border: '1px solid #f1f5f9',
              transition: 'all 0.3s ease',
              cursor: 'default'
            }} onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#fff';
              e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.05)';
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.borderColor = '#facc15';
            }} onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#f8fafc';
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = '#f1f5f9';
            }}>
              <div style={{
                background: '#fef9c3',
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#854d0e',
                marginBottom: '24px'
              }}>
                <feature.icon size={28} />
              </div>
              <h3 style={{ fontWeight: '800', fontSize: '1.125rem', marginBottom: '12px', color: '#0f172a' }}>{feature.title}</h3>
              <p style={{ fontSize: '0.9375rem', color: '#64748b', lineHeight: '1.6' }}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 640px) {
          .features-grid { grid-template-columns: 1fr !important; }
          #features-section { padding: 60px 0 !important; }
        }
      `}</style>
    </section>
  );
};

export default Features;
