import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Calendar, Clock, MapPin } from 'lucide-react';

const upcoming = [
  { id: 101, name: "2022 Range Rover Velar", start: "Tomorrow, 10:00 AM", location: "Indore", image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=800" },
  { id: 102, name: "2023 Audi Q5 Sportback", start: "25 Oct, 02:00 PM", location: "Bhopal", image: "https://images.unsplash.com/photo-1541443131876-44b03de101c5?auto=format&fit=crop&q=80&w=800" },
  { id: 103, name: "2021 Mercedes-Benz GLC", start: "26 Oct, 11:00 AM", location: "Indore", image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=800" },
];

const UpcomingAuctions = () => {
  return (
    <div className="upcoming-auctions-page">
      <Header />
      <main style={{paddingTop: '100px', background: '#f8fafc'}}>
        <section style={{ padding: '80px 0' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '64px' }}>
              <h1 style={{ fontSize: 'clamp(32px, 5vw, 42px)', fontWeight: '900', color: '#0f172a', marginBottom: '16px' }}>Upcoming <span className="highlight">Auctions</span></h1>
              <p style={{ color: '#64748b', fontSize: '1.125rem', fontWeight: '500' }}>Get ready for these premium vehicles coming soon to Indore.</p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '32px'
            }}>
              {upcoming.map((car) => (
                <div key={car.id} style={{ background: '#fff', borderRadius: '24px', overflow: 'hidden', border: '1px solid #f1f5f9', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}>
                  <div style={{ position: 'relative', height: '220px' }}>
                    <img src={car.image} alt={car.name} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} />
                    <div style={{ position: 'absolute', top: '16px', left: '16px', background: '#0f172a', color: '#fff', padding: '6px 12px', borderRadius: '100px', fontSize: '11px', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Calendar size={14} color="#facc15" /> COMING SOON
                    </div>
                  </div>
                  <div style={{ padding: '24px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a', marginBottom: '16px' }}>{car.name}</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#64748b', fontSize: '14px', fontWeight: '600' }}>
                        <Clock size={16} color="#facc15" /> Starts: {car.start}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#64748b', fontSize: '14px', fontWeight: '600' }}>
                        <MapPin size={16} color="#facc15" /> Location: {car.location}
                      </div>
                    </div>
                    <button className="btn-outline" style={{ width: '100%', padding: '12px' }}>Remind Me</button>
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

export default UpcomingAuctions;
