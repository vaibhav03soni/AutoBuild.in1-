import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const CTA = () => {
  const navigate = useNavigate();
  return (
    <section style={{ padding: '80px 0' }} id="cta-section">
      <div className="container">
        <div style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          borderRadius: '40px',
          padding: '60px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '60px',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 50px 100px -20px rgba(15, 23, 42, 0.3)'
        }} className="cta-container">
          {/* Abstract background elements */}
          <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(250, 204, 21, 0.1) 0%, transparent 70%)' }}></div>
          <div style={{ position: 'absolute', bottom: '-50px', left: '-50px', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(250, 204, 21, 0.05) 0%, transparent 70%)' }}></div>

          <div style={{ position: 'relative', zIndex: 1 }} className="cta-content">
            <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: '900', color: '#fff', lineHeight: '1.1', letterSpacing: '-0.02em', marginBottom: '24px' }}>
              Your Next Premium <br />
              Car is Just a <span style={{ color: '#facc15' }}>Bid Away</span>.
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.125rem', marginBottom: '40px', maxWidth: '480px', lineHeight: '1.7', fontWeight: '500' }} className="cta-description">
              Join the most trusted car bidding community in India. Whether buying or selling, experience excellence with autobidder.in.
            </p>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }} className="cta-actions">
              <button className="btn-primary" style={{ padding: '1.125rem 2.5rem', fontSize: '1rem' }} onClick={() => navigate('/register')}>
                Get Started Now <ArrowRight size={20} style={{ marginLeft: '12px' }} />
              </button>
              <button style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff',
                padding: '1.125rem 2.5rem',
                borderRadius: '8px',
                fontWeight: '700',
                cursor: 'pointer',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.2s'
              }} className="cta-secondary-btn" onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'} onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'} onClick={() => navigate('/download')}>
                Download App
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', position: 'relative', zIndex: 1 }} className="cta-image">
             <div style={{
               width: 'clamp(240px, 30vw, 260px)',
               height: 'clamp(480px, 60vw, 520px)',
               backgroundColor: '#0f172a',
               borderRadius: '36px',
               padding: '10px',
               boxShadow: '0 40px 80px rgba(0,0,0,0.5)',
               border: '1px solid rgba(255,255,255,0.1)'
             }}>
               <div style={{ height: '100%', background: '#f8fafc', borderRadius: '28px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ height: '120px', background: '#facc15', borderRadius: '16px', padding: '16px', color: '#0f172a' }}>
                     <div style={{ fontSize: '10px', opacity: 0.8, fontWeight: '800' }}>WALLET BALANCE</div>
                     <div style={{ fontSize: '20px', fontWeight: '900', marginTop: '4px' }}>₹12,45,000</div>
                     <div style={{ background: 'rgba(0,0,0,0.1)', padding: '4px 8px', borderRadius: '100px', fontSize: '8px', fontWeight: '800', display: 'inline-block', marginTop: '12px' }}>VERIFIED KYC</div>
                  </div>
                  <div style={{ height: '20px', background: '#e2e8f0', width: '60%', borderRadius: '4px' }}></div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                     <div style={{ height: '80px', background: '#fff', borderRadius: '12px', border: '1px solid #f1f5f9' }}></div>
                     <div style={{ height: '80px', background: '#fff', borderRadius: '12px', border: '1px solid #f1f5f9' }}></div>
                  </div>
                  <div style={{ marginTop: 'auto', background: '#0f172a', padding: '12px', borderRadius: '12px', textAlign: 'center', color: '#fff', fontSize: '12px', fontWeight: '800' }}>Place Bid</div>
               </div>
             </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .cta-container { padding: 40px 20px !important; border-radius: 24px !important; }
          .cta-content { text-align: center; }
          .cta-description { margin: 0 auto 32px !important; }
          .cta-actions { justify-content: center; }
          .cta-secondary-btn { width: 100%; }
          .cta-actions .btn-primary { width: 100%; }
        }
      `}</style>
    </section>
  );
};

export default CTA;
