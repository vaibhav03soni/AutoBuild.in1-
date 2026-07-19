import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Check, Zap } from 'lucide-react';

const Pricing = () => {
  return (
    <div className="pricing-page">
      <Header />
      <main style={{paddingTop: '100px', background: '#f8fafc'}}>
        <section style={{ padding: '80px 0' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '64px' }}>
              <div style={{ color: '#854d0e', fontWeight: '800', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px' }}>
                Simple Pricing
              </div>
              <h1 style={{ fontSize: 'clamp(32px, 5vw, 42px)', fontWeight: '900', color: '#0f172a', marginBottom: '16px' }}>
                Membership <span className="highlight">Plans</span>
              </h1>
              <p style={{ color: '#64748b', fontSize: '1.125rem', fontWeight: '500', maxWidth: '600px', margin: '0 auto' }}>
                Choose the perfect plan for your car buying and selling needs in Indore.
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '32px',
              maxWidth: '1000px',
              margin: '0 auto'
            }} className="pricing-grid">

              <div style={{
                padding: '48px',
                background: '#fff',
                borderRadius: '32px',
                border: '1px solid #e2e8f0',
                textAlign: 'left',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column'
              }}>
                <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#0f172a', marginBottom: '8px' }}>Free</h3>
                <div style={{ fontSize: '48px', fontWeight: '900', color: '#0f172a', marginBottom: '24px' }}>₹0<span style={{ fontSize: '16px', color: '#64748b', fontWeight: '500' }}>/mo</span></div>

                <ul style={{ listStyle: 'none', padding: 0, marginBottom: '40px', flex: 1 }}>
                  {[
                    "Browse all auctions",
                    "Up to 2 active bids",
                    "Standard vehicle reports",
                    "Email support"
                  ].map((feat, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', color: '#475569', fontWeight: '600', fontSize: '15px' }}>
                      <Check size={18} color="#facc15" strokeWidth={3} /> {feat}
                    </li>
                  ))}
                </ul>

                <button className="btn-outline" style={{ width: '100%', padding: '14px' }}>Get Started</button>
              </div>

              <div style={{
                padding: '48px',
                background: '#0f172a',
                color: '#fff',
                borderRadius: '32px',
                border: '1px solid #1e293b',
                textAlign: 'left',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                transform: 'scale(1.05)',
                boxShadow: '0 30px 60px -12px rgba(15, 23, 42, 0.25)'
              }} className="premium-card">
                <div style={{ position: 'absolute', top: '24px', right: '24px', background: '#facc15', color: '#0f172a', padding: '6px 14px', borderRadius: '100px', fontSize: '11px', fontWeight: '900', textTransform: 'uppercase' }}>Most Popular</div>
                <h3 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '8px' }}>Premium</h3>
                <div style={{ fontSize: '48px', fontWeight: '900', marginBottom: '24px' }}>₹999<span style={{ fontSize: '16px', color: '#94a3b8', fontWeight: '500' }}>/mo</span></div>

                <ul style={{ listStyle: 'none', padding: 0, marginBottom: '40px', flex: 1 }}>
                  {[
                    "Unlimited active bids",
                    "Priority vehicle reports",
                    "AI price suggestions",
                    "Early access to auctions",
                    "24/7 Priority support"
                  ].map((feat, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', color: '#94a3b8', fontWeight: '600', fontSize: '15px' }}>
                      <Check size={18} color="#facc15" strokeWidth={3} /> {feat}
                    </li>
                  ))}
                </ul>

                <button className="btn-primary" style={{ width: '100%', padding: '14px' }}>Get Premium <Zap size={18} style={{ marginLeft: '10px' }} /></button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <style>{`
        @media (max-width: 768px) {
          .premium-card { transform: scale(1) !important; margin-top: 20px; }
          .pricing-grid { gap: 40px !important; }
        }
      `}</style>
      <Footer />
    </div>
  );
};

export default Pricing;
