import React from 'react';
import { Quote, Star } from 'lucide-react';

const Testimonials = () => {
  return (
    <section style={{ padding: '80px 0', background: '#fdfaff' }} id="testimonials-section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
           <h2 style={{ fontSize: 'clamp(28px, 4vw, 32px)', fontWeight: '800', marginBottom: '16px' }}>What People Say About <span className="highlight">autobidder.in</span></h2>
           <p style={{ color: '#64748b' }}>Don't just take our word for it, hear from our community.</p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px'
        }} className="testimonials-grid">
           {[1].map((item) => (
             <div key={item} className="glass-card" style={{ padding: '32px', background: '#fff' }}>
                <Quote size={40} color="#facc15" style={{ opacity: 0.3, marginBottom: '20px' }} />
                <p style={{ fontSize: '1.125rem', fontWeight: '500', color: '#1e1b4b', marginBottom: '24px', fontStyle: 'italic', lineHeight: '1.7' }}>
                  "We had an excellent experience working with the autobidder.in team. Their platform delivered a visually stunning and user-friendly auction experience that exceeded our expectations."
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                   <img src={`https://i.pravatar.cc/60?img=${item+30}`} alt="user" style={{ width: '50px', height: '50px', borderRadius: '12px' }} />
                   <div>
                      <h5 style={{ fontWeight: '800', marginBottom: '2px' }}>Alex Walker</h5>
                      <p style={{ fontSize: '12px', color: '#64748b' }}>Senior Executive, Ford Motor Company</p>
                   </div>
                </div>
                <div style={{ marginTop: '30px', paddingTop: '20px', borderTop: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: '8px' }}>
                   <div style={{ color: '#059669' }}><Star size={16} fill="currentColor" /></div>
                   <span style={{ fontSize: '14px', fontWeight: '700', color: '#64748b' }}>Trustpilot</span>
                </div>
             </div>
           ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          #testimonials-section { padding: 60px 0 !important; }
          .testimonials-grid { grid-template-columns: 1fr !important; }
          .glass-card { padding: 24px !important; }
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
