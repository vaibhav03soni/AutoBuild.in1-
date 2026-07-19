import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Partners from '../components/Partners';
import { Search, Filter } from 'lucide-react';

const BrowseVehicles = () => {
  return (
    <div className="browse-vehicles-page">
      <Header />
      <main style={{paddingTop: '100px'}}>
        <section className="section-padding">
          <div className="container">
            <h1 className="section-title" style={{ textAlign: 'center', marginBottom: '40px' }}>Browse <span className="highlight">Vehicles</span></h1>

            <div style={{
              display: 'flex',
              gap: '15px',
              maxWidth: '800px',
              margin: '0 auto 50px',
              background: '#fff',
              padding: '12px 24px',
              borderRadius: '16px',
              boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
              border: '1px solid #f1f5f9'
            }}>
              <Search color="#64748b" />
              <input
                type="text"
                placeholder="Search by brand, model or year..."
                style={{ flex: 1, border: 'none', outline: 'none', fontSize: '16px' }}
              />
              <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', color: '#0f172a', fontWeight: '700' }}>
                <Filter size={20} /> Filters
              </button>
            </div>

            <Partners />

            <div style={{marginTop: '50px', textAlign: 'center', padding: '100px', background: '#f8fafc', borderRadius: '24px', border: '2px dashed #e2e8f0'}}>
              <h3 style={{ color: '#64748b' }}>Select a brand above to see available listings</h3>
              <p style={{ color: '#94a3b8', marginTop: '10px' }}>Real-time inventory is being updated...</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default BrowseVehicles;
