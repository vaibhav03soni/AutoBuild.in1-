import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const PrivacyPolicy = () => {
  return (
    <div className="privacy-page">
      <Header />
      <main style={{paddingTop: '100px', background: '#f8fafc'}}>
        <section style={{ padding: '80px 0' }}>
          <div className="container" style={{maxWidth: '800px'}}>
            <div style={{ background: '#fff', padding: 'clamp(24px, 5vw, 60px)', borderRadius: '32px', boxShadow: '0 20px 50px rgba(0,0,0,0.05)', border: '1px solid #f1f5f9' }}>
              <h1 style={{ fontSize: 'clamp(28px, 4vw, 36px)', fontWeight: '900', color: '#0f172a', marginBottom: '32px' }}>Privacy <span className="highlight">Policy</span></h1>

              <div style={{ lineHeight: '1.8', color: '#475569' }}>
                <p style={{ marginBottom: '24px' }}>Last Updated: October 2023</p>

                <p style={{ marginBottom: '24px' }}>Welcome to <strong>autobuild.in</strong>. Your privacy is critically important to us. This Privacy Policy describes how your personal information is collected, used, and shared when you visit or make a purchase from our platform.</p>

                <h3 style={{ color: '#0f172a', fontSize: '20px', fontWeight: '800', marginTop: '40px', marginBottom: '16px' }}>1. Information We Collect</h3>
                <p style={{ marginBottom: '24px' }}>We collect personal information that you provide to us such as name, address, contact information, passwords and security data, and payment information. We also collect certain information automatically when you visit, use or navigate the platform.</p>

                <h3 style={{ color: '#0f172a', fontSize: '20px', fontWeight: '800', marginTop: '40px', marginBottom: '16px' }}>2. How We Use Your Information</h3>
                <p style={{ marginBottom: '24px' }}>We use personal information collected via our platform for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.</p>

                <h3 style={{ color: '#0f172a', fontSize: '20px', fontWeight: '800', marginTop: '40px', marginBottom: '16px' }}>3. Will Your Information Be Shared?</h3>
                <p style={{ marginBottom: '24px' }}>We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations.</p>

                <h3 style={{ color: '#0f172a', fontSize: '20px', fontWeight: '800', marginTop: '40px', marginBottom: '16px' }}>4. Security of Your Information</h3>
                <p style={{ marginBottom: '24px' }}>We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
