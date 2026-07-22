import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const VehicleDetails = () => {
  return (
    <div className="vehicle-details-page">
      <Header />
      <main style={{paddingTop: '100px'}}>
        <section className="section-padding">
          <div className="container">
            <h1 className="section-title">Vehicle <span className="highlight">Details</span></h1>
            <div style={{marginTop: '50px', display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '40px'}}>
              <div style={{height: '400px', borderRadius: '20px', overflow: 'hidden'}}>
                <img
                  src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1000"
                  alt="Mahindra Thar 2023"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div>
                <h2>Mahindra Thar 2023</h2>
                <p style={{fontSize: '24px', fontWeight: 'bold', color: '#facc15', margin: '20px 0'}}>₹15,00,000</p>
                <div style={{background: '#f8fafc', padding: '24px', borderRadius: '16px', border: '1px solid #f1f5f9'}}>
                  <p style={{ marginBottom: '12px', display: 'flex', justifyContent: 'space-between' }}><span style={{ color: '#64748b', fontWeight: '600' }}>Condition:</span> <span style={{ color: '#0f172a', fontWeight: '800' }}>Excellent</span></p>
                  <p style={{ marginBottom: '12px', display: 'flex', justifyContent: 'space-between' }}><span style={{ color: '#64748b', fontWeight: '600' }}>Kilometers:</span> <span style={{ color: '#0f172a', fontWeight: '800' }}>12,000 km</span></p>
                  <p style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: '#64748b', fontWeight: '600' }}>Fuel:</span> <span style={{ color: '#0f172a', fontWeight: '800' }}>Diesel</span></p>
                </div>
                <button className="btn-primary" style={{marginTop: '24px', width: '100%', padding: '16px', fontSize: '1.125rem'}}>Bid Now</button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default VehicleDetails;
