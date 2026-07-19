import React from 'react';
import { CheckCircle2, ShieldCheck, Zap, TrendingUp } from 'lucide-react';

const AppShowcase = () => {
  return (
    <section style={{ padding: '80px 0', backgroundColor: '#fff', overflow: 'hidden' }} id="app-showcase">
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '60px',
          alignItems: 'center'
        }} className="showcase-grid">

          <div style={{ position: 'relative' }} className="showcase-card-container">
             <div className="glass-card" style={{
               padding: '40px',
               maxWidth: '440px',
               width: '100%',
               margin: '0 auto',
               position: 'relative',
               zIndex: 2,
               backgroundColor: '#fff',
               border: '1px solid #e2e8f0',
               boxShadow: '0 30px 60px -12px rgba(15, 23, 42, 0.12)'
             }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
                   <div style={{ background: '#fef9c3', padding: '10px', borderRadius: '12px' }}>
                     <ShieldCheck color="#854d0e" size={24} />
                   </div>
                   <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#0f172a' }}>Auction Verified</h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                   {[
                     { t: "Mechanical & Electrical Check", c: true },
                     { t: "Accident & Insurance History", c: true },
                     { t: "RTD Registration Status", c: true },
                     { t: "Price Benchmarking", c: true }
                   ].map((item, i) => (
                     <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <div style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          backgroundColor: '#facc15',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 4px 6px rgba(250, 204, 21, 0.3)'
                        }}>
                          <CheckCircle2 color="#0f172a" size={16} />
                        </div>
                        <span style={{ fontWeight: '700', fontSize: '15px', color: '#1e293b' }}>{item.t}</span>
                     </div>
                   ))}
                </div>

                <div style={{
                  marginTop: '40px',
                  padding: '20px',
                  background: '#f8fafc',
                  borderRadius: '16px',
                  border: '1px solid #f1f5f9',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px'
                }}>
                   <div style={{ fontSize: '24px' }}>🏆</div>
                   <div>
                     <div style={{ fontSize: '11px', fontWeight: '800', color: '#854d0e', textTransform: 'uppercase' }}>Platinum Standard</div>
                     <div style={{ fontSize: '14px', fontWeight: '700', color: '#64748b' }}>Verified by 40+ Specialists</div>
                   </div>
                </div>
             </div>

             <div style={{
               position: 'absolute',
               top: '50%',
               left: '50%',
               transform: 'translate(-50%, -50%)',
               width: 'min(500px, 100vw)',
               height: 'min(500px, 100vw)',
               background: 'radial-gradient(circle, rgba(250, 204, 21, 0.05) 0%, transparent 70%)',
               zIndex: 1
             }}></div>
          </div>

          <div className="showcase-content">
             <div style={{ color: '#854d0e', fontWeight: '800', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px' }}>
               Market Leadership
             </div>
             <h2 style={{ fontSize: 'clamp(32px, 4vw, 40px)', fontWeight: '900', color: '#0f172a', letterSpacing: '-0.02em', lineHeight: '1.2', marginBottom: '32px' }}>
               Revolutionizing the way <br />
               India <span className="highlight" style={{ color: '#facc15' }}>bids for cars</span>.
             </h2>

             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginBottom: '56px' }} className="showcase-stats">
                <div>
                   <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: '900', color: '#0f172a', marginBottom: '8px' }}>29M+</h2>
                   <p style={{ color: '#64748b', fontSize: '14px', fontWeight: '800', textTransform: 'uppercase' }}>Verified Users</p>
                </div>
                <div>
                   <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: '900', color: '#0f172a', marginBottom: '8px' }}>100M+</h2>
                   <p style={{ color: '#64748b', fontSize: '14px', fontWeight: '800', textTransform: 'uppercase' }}>Bids Processed</p>
                </div>
             </div>

             <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                {[
                  { icon: Zap, title: "Industry-First Technology", desc: "Our real-time engine handles thousands of bids per second with sub-100ms latency." },
                  { icon: TrendingUp, title: "Data-Driven Decisions", desc: "Access proprietary market data and AI valuations to ensure you never overpay." }
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: '20px' }}>
                     <div style={{ background: '#fef9c3', padding: '14px', borderRadius: '16px', height: 'fit-content' }}>
                        <item.icon color="#854d0e" size={24} />
                     </div>
                     <div>
                        <h4 style={{ fontWeight: '800', fontSize: '1.125rem', marginBottom: '8px', color: '#0f172a' }}>{item.title}</h4>
                        <p style={{ fontSize: '0.9375rem', color: '#64748b', lineHeight: '1.6', fontWeight: '500' }}>{item.desc}</p>
                     </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          #app-showcase { padding: 60px 0 !important; }
          .showcase-grid { gap: 40px !important; }
          .showcase-content { text-align: center; }
          .showcase-content > div:last-child { align-items: flex-start; text-align: left; }
          .showcase-stats { gap: 20px !important; }
        }
      `}</style>
    </section>
  );
};

export default AppShowcase;
