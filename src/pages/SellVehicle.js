import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Camera, Upload, CheckCircle } from 'lucide-react';

const SellVehicle = () => {
  return (
    <div className="sell-vehicle-page">
      <Header />
      <main style={{paddingTop: '100px', background: '#f8fafc'}}>
        <section style={{ padding: '60px 0' }}>
          <div className="container" style={{ maxWidth: '800px' }}>
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <h1 style={{ fontSize: 'clamp(32px, 5vw, 42px)', fontWeight: '900', color: '#0f172a', marginBottom: '16px' }}>
                Sell Your <span className="highlight">Vehicle</span>
              </h1>
              <p style={{ color: '#64748b', fontSize: '1.125rem', fontWeight: '500' }}>
                List your car and reach thousands of verified buyers in Indore.
              </p>
            </div>

            <div style={{ background: '#fff', padding: 'clamp(24px, 5vw, 48px)', borderRadius: '32px', boxShadow: '0 20px 50px rgba(0,0,0,0.05)', border: '1px solid #f1f5f9' }}>
              <form>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '32px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700', color: '#1e293b', fontSize: '14px' }}>Brand & Model</label>
                    <input type="text" style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', outline: 'none' }} placeholder="e.g. Mahindra Thar" />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700', color: '#1e293b', fontSize: '14px' }}>Manufacturing Year</label>
                    <input type="number" style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', outline: 'none' }} placeholder="2023" />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '32px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700', color: '#1e293b', fontSize: '14px' }}>Fuel Type</label>
                    <select style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', outline: 'none' }}>
                      <option>Petrol</option>
                      <option>Diesel</option>
                      <option>Electric</option>
                      <option>CNG</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700', color: '#1e293b', fontSize: '14px' }}>Transmission</label>
                    <select style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', outline: 'none' }}>
                      <option>Manual</option>
                      <option>Automatic</option>
                    </select>
                  </div>
                </div>

                <div style={{ marginBottom: '32px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700', color: '#1e293b', fontSize: '14px' }}>Upload Photos</label>
                  <div style={{ border: '2px dashed #e2e8f0', borderRadius: '16px', padding: '40px', textAlign: 'center', cursor: 'pointer', transition: 'all 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.borderColor = '#facc15'}>
                    <Camera size={40} color="#94a3b8" style={{ marginBottom: '16px' }} />
                    <p style={{ color: '#64748b', fontWeight: '600' }}>Click to upload or drag and drop</p>
                    <p style={{ color: '#94a3b8', fontSize: '12px', marginTop: '4px' }}>PNG, JPG up to 10MB</p>
                  </div>
                </div>

                <div style={{ marginBottom: '40px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700', color: '#1e293b', fontSize: '14px' }}>Expected Starting Price (₹)</label>
                  <input type="text" style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', outline: 'none', fontSize: '18px', fontWeight: '800' }} placeholder="e.g. 10,00,000" />
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', padding: '16px', fontSize: '1.125rem' }}>
                  Post Auction <Upload size={20} style={{ marginLeft: '12px' }} />
                </button>
              </form>
            </div>

            <div style={{ marginTop: '48px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
               {[
                 { t: "Verified Listings", d: "Trusted by thousands" },
                 { t: "Quick Approval", d: "Live in under 24 hours" },
                 { t: "Best Market Value", d: "Competitive bidding" }
               ].map((item, i) => (
                 <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <CheckCircle size={20} color="#facc15" />
                    <div>
                      <div style={{ fontWeight: '800', fontSize: '14px', color: '#0f172a' }}>{item.t}</div>
                      <div style={{ fontSize: '12px', color: '#64748b' }}>{item.d}</div>
                    </div>
                 </div>
               ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SellVehicle;
