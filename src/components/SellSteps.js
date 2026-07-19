import React from 'react';

const steps = [
  {
    step: 1,
    title: "Fill Car Details",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=400"
  },
  {
    step: 2,
    title: "Add Pictures",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=400"
  },
  {
    step: 3,
    title: "Get Valuation",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=400"
  },
  {
    step: 4,
    title: "Sell Fast",
    image: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=400"
  }
];

const SellSteps = () => {
  return (
    <section style={{padding: '60px 0', backgroundColor: '#fff'}}>
      <div className="container">
        <h2 style={{textAlign: 'center', fontSize: '24px', fontWeight: '800', marginBottom: '40px'}}>Sell Your Car In 4 Easy Steps</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '15px'
        }}>
          {steps.map((s) => (
            <div key={s.step} style={{
              borderRadius: '16px',
              overflow: 'hidden',
              position: 'relative',
              boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
            }}>
              <img src={s.image} alt={s.title} style={{width: '100%', height: '160px', objectFit: 'cover'}} />
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                background: 'rgba(15, 23, 42, 0.8)',
                padding: '10px',
                color: '#fff'
              }}>
                <div style={{fontSize: '12px', opacity: 0.8}}>Step {s.step}:</div>
                <div style={{fontSize: '14px', fontWeight: '700'}}>{s.title}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{textAlign: 'center', marginTop: '30px'}}>
           <button style={{
             background: '#ff7a67',
             color: '#fff',
             border: 'none',
             padding: '15px 40px',
             borderRadius: '12px',
             fontWeight: '800',
             fontSize: '16px',
             cursor: 'pointer',
             boxShadow: '0 10px 15px -3px rgba(255, 122, 103, 0.3)'
           }}>START SELLING NOW</button>
        </div>
      </div>
    </section>
  );
};

export default SellSteps;
