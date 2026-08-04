import React from 'react';
import { Smartphone, Apple } from 'lucide-react';

const DownloadSection = () => {
  return (
    <section style={{ padding: '60px 0', background: '#f8fafc' }} id="download-section">
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '40px',
          alignItems: 'center',
          background: '#fff',
          borderRadius: '32px',
          padding: '40px',
          boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
          border: '1px solid #f1f5f9'
        }} className="download-container">
          <div className="download-content">
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 32px)', fontWeight: '900', marginBottom: '20px', color: '#0f172a', letterSpacing: '-0.02em' }}>
              Download the <span className="highlight" style={{ color: '#facc15' }}>autobidder.in</span> App
            </h2>
            <p style={{ color: '#64748b', fontSize: '1.125rem', marginBottom: '35px', lineHeight: '1.6', fontWeight: '500' }}>
              Take your car bidding experience to the next level. Get real-time notifications,
              participate in live auctions, and manage your listings from anywhere.
            </p>

            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }} className="download-btns">
              <button style={{
                background: '#0f172a',
                color: '#fff',
                padding: '12px 24px',
                borderRadius: '12px',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                cursor: 'pointer',
                transition: 'transform 0.2s'
              }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                <Apple size={24} color="#facc15" />
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: '10px', fontWeight: '700', opacity: 0.8 }}>Download on the</div>
                  <div style={{ fontSize: '16px', fontWeight: '800' }}>App Store</div>
                </div>
              </button>

              <button style={{
                background: '#0f172a',
                color: '#fff',
                padding: '12px 24px',
                borderRadius: '12px',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                cursor: 'pointer',
                transition: 'transform 0.2s'
              }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                <Smartphone size={24} color="#facc15" />
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: '10px', fontWeight: '700', opacity: 0.8 }}>GET IT ON</div>
                  <div style={{ fontSize: '16px', fontWeight: '800' }}>Google Play</div>
                </div>
              </button>
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{
              display: 'inline-block',
              padding: '24px',
              background: '#fff',
              borderRadius: '24px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
              border: '1px solid #f1f5f9'
            }}>
              <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://autobidder.in&color=0f172a" alt="QR Code" style={{ width: '150px', height: '150px' }} />
              <p style={{ marginTop: '16px', fontSize: '12px', fontWeight: '800', color: '#0f172a', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Scan to Download</p>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .download-container { padding: 32px 24px !important; border-radius: 24px !important; }
          .download-content { text-align: center; }
          .download-btns { justify-content: center; }
          .download-btns button { width: 100%; justify-content: center; }
        }
      `}</style>
    </section>
  );
};

export default DownloadSection;
