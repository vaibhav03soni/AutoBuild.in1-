import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Car, Zap, Shield, Search } from 'lucide-react';
import '../styles/Auctions.css';

const cars = [
  { id: 1, name: 'Mahindra Thar (2018)', price: '9,30,100', image: 'https://images.unsplash.com/photo-1626379616459-b2ce1d9decbc?auto=format&fit=crop&q=80&w=400', type: 'SUV', fuel: 'Diesel', transmission: 'Manual' },
  { id: 2, name: 'Maruti Baleno (2020)', price: '6,50,000', image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=400', type: 'Hatchback', fuel: 'Petrol', transmission: 'Manual' },
  { id: 3, name: 'Hyundai Verna (2019)', price: '8,75,000', image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=400', type: 'Sedan', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 4, name: 'Tata Nexon EV (2021)', price: '12,40,000', image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=400', type: 'Electric', fuel: 'Electric', transmission: 'Automatic' },
];

const Auctions = () => {
  return (
    <div className="auctions-page">
      <Header />
      <div className="auctions-hero">
        <div className="container">
          <h1 style={{ fontWeight: '900' }}>Live <span style={{ color: '#facc15' }}>Auctions</span></h1>
          <p style={{ fontSize: '1.125rem', opacity: 0.9 }}>Find your next vehicle at an unbeatable price in Indore.</p>
        </div>
      </div>

      <section className="auctions-section section-padding">
        <div className="container">
          <div className="filters" style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '10px', marginBottom: '40px' }}>
            <button className="filter-btn active">All</button>
            <button className="filter-btn" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Car size={16} /> SUV</button>
            <button className="filter-btn" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Car size={16} /> Sedan</button>
            <button className="filter-btn" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Car size={16} /> Hatchback</button>
            <button className="filter-btn" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Zap size={16} /> Electric</button>
          </div>

          <div className="car-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' }}>
            {cars.map(car => (
              <div className="car-card" key={car.id} style={{ background: '#fff', borderRadius: '20px', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)', transition: 'all 0.3s' }}>
                <div className="car-image" style={{ position: 'relative', height: '220px' }}>
                  <img src={car.image} alt={car.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div className="badge" style={{ position: 'absolute', top: '15px', right: '15px', background: '#facc15', color: '#0f172a', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '800' }}>LIVE</div>
                </div>
                <div className="car-info" style={{ padding: '24px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#1e293b', marginBottom: '12px' }}>{car.name}</h3>
                  <div className="car-specs" style={{ fontSize: '13px', color: '#64748b', marginBottom: '20px', fontWeight: '600' }}>
                    <span>{car.fuel}</span> • <span>{car.transmission}</span> • <span>{car.type}</span>
                  </div>
                  <div className="car-price" style={{ display: 'flex', flexDirection: 'column', marginBottom: '20px' }}>
                    <small style={{ fontSize: '11px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase' }}>Current Bid</small>
                    <span style={{ fontSize: '24px', fontWeight: '900', color: '#0f172a' }}>₹{car.price}</span>
                  </div>
                  <button onClick={() => window.location.href=`/vehicle-details/${car.id}`} className="btn-primary" style={{ width: '100%', padding: '12px', borderRadius: '12px' }}>Place Bid</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Auctions;
