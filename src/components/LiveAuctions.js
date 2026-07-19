import React from 'react';
import { Clock, MapPin, TrendingUp, Heart, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const auctions = [
  {
    id: 1,
    name: "2023 Tesla Model 3 Performance",
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=800",
    price: "₹45.5L",
    currentBid: "₹38.2L",
    location: "Indore, MP",
    timeLeft: "04:20:15",
    bidCount: 24
  },
  {
    id: 2,
    name: "2022 BMW M4 Competition",
    image: "https://images.unsplash.com/photo-1603577372384-39345300162a?auto=format&fit=crop&q=80&w=800",
    price: "₹85.0L",
    currentBid: "₹72.9L",
    location: "Mumbai, MH",
    timeLeft: "01:45:05",
    bidCount: 42
  },
  {
    id: 3,
    name: "2021 Porsche 911 Carrera",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800",
    price: "₹1.25Cr",
    currentBid: "₹98.0L",
    location: "Delhi, DL",
    timeLeft: "12:10:30",
    bidCount: 18
  }
];

const LiveAuctions = () => {
  const navigate = useNavigate();

  return (
    <section style={{ padding: '80px 0', background: '#f8fafc' }} id="live-auctions-section">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px', flexWrap: 'wrap', gap: '20px' }} className="live-auctions-header">
          <div style={{ maxWidth: '600px' }}>
            <div style={{ color: '#854d0e', fontWeight: '800', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>
              Happening Now
            </div>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 36px)', fontWeight: '900', color: '#0f172a', letterSpacing: '-0.02em' }}>Live <span style={{ color: '#facc15' }}>Auctions</span></h2>
          </div>
          <button onClick={() => navigate('/auctions')} style={{
            background: 'transparent',
            border: 'none',
            color: '#1e293b',
            fontWeight: '800',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            padding: '0'
          }} className="view-all-btn">
            View all auctions <ChevronRight size={20} color="#facc15" />
          </button>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px'
        }} className="auctions-grid">
          {auctions.map((car) => (
            <div key={car.id} className="glass-card" style={{ overflow: 'hidden', backgroundColor: '#fff' }}>
              <div style={{ position: 'relative', height: '240px' }}>
                <img src={car.image} alt={car.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{
                  position: 'absolute',
                  top: '16px',
                  left: '16px',
                  background: '#facc15',
                  color: '#0f172a',
                  padding: '6px 14px',
                  borderRadius: '100px',
                  fontSize: '11px',
                  fontWeight: '800',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                }}>
                  <span style={{ width: '6px', height: '6px', background: '#0f172a', borderRadius: '50%', animation: 'pulse 1s infinite' }}></span>
                  LIVE NOW
                </div>
                <button style={{ position: 'absolute', top: '16px', right: '16px', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', border: 'none', padding: '10px', borderRadius: '50%', color: '#fff', cursor: 'pointer' }}>
                  <Heart size={20} />
                </button>
              </div>

              <div style={{ padding: '28px' }}>
                <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#0f172a', marginBottom: '12px' }}>{car.name}</h3>

                <div style={{ display: 'flex', gap: '16px', color: '#64748b', fontSize: '13px', marginBottom: '24px', fontWeight: '600' }}>
                   <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><MapPin size={16} color="#facc15" /> {car.location}</span>
                   <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Clock size={16} color="#facc15" /> {car.timeLeft}</span>
                </div>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  background: '#f8fafc',
                  padding: '20px',
                  borderRadius: '20px',
                  marginBottom: '24px',
                  border: '1px solid #f1f5f9'
                }}>
                   <div>
                      <div style={{ fontSize: '11px', fontWeight: '800', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Current Bid</div>
                      <div style={{ fontSize: '20px', fontWeight: '900', color: '#0f172a', marginTop: '4px' }}>{car.currentBid}</div>
                      <div style={{ fontSize: '11px', color: '#854d0e', fontWeight: '800', marginTop: '2px' }}>{car.bidCount} bids placed</div>
                   </div>
                   <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '11px', fontWeight: '800', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Reserve</div>
                      <div style={{ fontSize: '20px', fontWeight: '900', color: '#0f172a', marginTop: '4px' }}>{car.price}</div>
                      <div style={{ fontSize: '11px', color: '#64748b', fontWeight: '800', marginTop: '2px' }}>Value</div>
                   </div>
                </div>

                <button onClick={() => navigate(`/vehicle-details/${car.id}`)} className="btn-primary" style={{ width: '100%', gap: '10px' }}>
                  Bid Now <TrendingUp size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          #live-auctions-section { padding: 60px 0 !important; }
          .live-auctions-header { align-items: flex-start !important; }
          .auctions-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default LiveAuctions;
