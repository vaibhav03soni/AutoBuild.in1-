import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Smartphone, Apple } from 'lucide-react';
import '../styles/Download.css';

const Download = () => {
  return (
    <div className="download-page">
      <Header />
      <div style={{ padding: '100px 0 60px', background: '#f8fafc' }} className="download-hero-section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 42px)', fontWeight: '800', marginBottom: '20px', color: '#1e293b' }}>
            Get the <span className="highlight" style={{ color: '#facc15' }}>autobidder.in</span> App
          </h1>
          <p style={{ color: '#64748b', fontSize: '1.125rem', marginBottom: '48px', maxWidth: '600px', margin: '0 auto' }}>
            The best way to participate in live auctions, track your bids, and sell your car on the go.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '30px',
            margin: '48px 0'
          }}>
            <div className="glass-card" style={{ padding: '40px', background: '#fff' }}>
              <div style={{ background: '#fef9c3', width: '80px', height: '80px', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#facc15', margin: '0 auto 25px' }}>
                <Smartphone size={40} />
              </div>
              <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '15px' }}>Android App</h2>
              <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '30px' }}>Download from Google Play Store for the best experience on Android devices.</p>
              <button className="btn-primary" style={{ width: '100%' }}>Download for Android</button>
            </div>

            <div className="glass-card" style={{ padding: '40px', background: '#fff' }}>
              <div style={{ background: '#fef9c3', width: '80px', height: '80px', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#facc15', margin: '0 auto 25px' }}>
                <Apple size={40} />
              </div>
              <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '15px' }}>iOS App</h2>
              <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '30px' }}>Available on the App Store for iPhone and iPad users.</p>
              <button className="btn-primary" style={{ width: '100%' }}>Download for iOS</button>
            </div>
          </div>

          <div style={{
            background: '#fff',
            padding: '32px',
            borderRadius: '24px',
            display: 'inline-block',
            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
            border: '1px solid #f1f5f9',
            width: '100%',
            maxWidth: '400px'
          }}>
             <h3 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '20px' }}>Or Scan QR Code</h3>
             <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://autobidder.in" alt="QR Code" style={{ borderRadius: '12px', maxWidth: '100%', height: 'auto' }} />
             <p style={{ marginTop: '15px', color: '#64748b', fontSize: '14px' }}>Point your camera at the QR code</p>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 640px) {
          .download-hero-section { padding: 80px 0 40px !important; }
          .glass-card { padding: 32px 24px !important; }
        }
      `}</style>
      <Footer />
    </div>
  );
};

export default Download;
