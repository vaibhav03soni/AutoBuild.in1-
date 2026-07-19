import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { HelpCircle, MessageSquare, Phone } from 'lucide-react';

const Support = () => {
  return (
    <div className="support-page">
      <Header />
      <main style={{paddingTop: '100px', background: '#f8fafc'}}>
        <section style={{ padding: '80px 0' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '64px' }}>
              <h1 style={{ fontSize: 'clamp(32px, 5vw, 42px)', fontWeight: '900', color: '#0f172a', marginBottom: '16px' }}>Customer <span className="highlight">Support</span></h1>
              <p style={{ color: '#64748b', fontSize: '1.125rem', fontWeight: '500' }}>We're here to help you 24/7 with any auction queries in Indore.</p>
            </div>

            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px'}}>
              <div style={{padding: '40px', background: '#fff', border: '1px solid #f1f5f9', borderRadius: '24px', textAlign: 'center', boxShadow: '0 10px 25px rgba(0,0,0,0.05)'}}>
                <div style={{ background: '#fef9c3', width: '64px', height: '64px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', color: '#854d0e' }}>
                  <HelpCircle size={32} />
                </div>
                <h3 style={{ fontWeight: '800', color: '#0f172a', marginBottom: '12px' }}>Knowledge Base</h3>
                <p style={{ color: '#64748b', marginBottom: '24px', fontSize: '15px' }}>Find answers to common questions in our detailed guides.</p>
                <button className="btn-outline" style={{ width: '100%' }}>Browse Help</button>
              </div>

              <div style={{padding: '40px', background: '#fff', border: '1px solid #f1f5f9', borderRadius: '24px', textAlign: 'center', boxShadow: '0 10px 25px rgba(0,0,0,0.05)'}}>
                <div style={{ background: '#fef9c3', width: '64px', height: '64px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', color: '#854d0e' }}>
                  <MessageSquare size={32} />
                </div>
                <h3 style={{ fontWeight: '800', color: '#0f172a', marginBottom: '12px' }}>Live Chat</h3>
                <p style={{ color: '#64748b', marginBottom: '24px', fontSize: '15px' }}>Chat with our support executives for instant resolution.</p>
                <button className="btn-primary" style={{ width: '100%' }}>Start Chat</button>
              </div>

              <div style={{padding: '40px', background: '#fff', border: '1px solid #f1f5f9', borderRadius: '24px', textAlign: 'center', boxShadow: '0 10px 25px rgba(0,0,0,0.05)'}}>
                <div style={{ background: '#fef9c3', width: '64px', height: '64px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', color: '#854d0e' }}>
                  <Phone size={32} />
                </div>
                <h3 style={{ fontWeight: '800', color: '#0f172a', marginBottom: '12px' }}>Call Support</h3>
                <p style={{ color: '#64748b', marginBottom: '24px', fontSize: '15px' }}>Reach out to our team directly at +91 1800-123-4567.</p>
                <button className="btn-outline" style={{ width: '100%' }}>Call Now</button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Support;
