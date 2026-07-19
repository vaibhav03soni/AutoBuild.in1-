import React from 'react';
import { useNavigate } from 'react-router-dom';

const allPartners = [
  { name: "Maruti Suzuki", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Suzuki_logo_2.svg/2560px-Suzuki_logo_2.svg.png" },
  { name: "Hyundai", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Hyundai_Motor_Company_logo.svg/2560px-Hyundai_Motor_Company_logo.svg.png" },
  { name: "Tata", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Tata_logo.svg/2560px-Tata_logo.svg.png" },
  { name: "Mahindra", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Mahindra_Auto_logo.svg/2560px-Mahindra_Auto_logo.svg.png" },
  { name: "Kia", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Kia_logo_2021.svg/2560px-Kia_logo_2021.svg.png" },
  { name: "Honda", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Honda_Logo.svg/2560px-Honda_Logo.svg.png" },
  { name: "Toyota", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Toyota_carlogo.svg/2560px-Toyota_carlogo.svg.png" },
  { name: "Volkswagen", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Volkswagen_logo_2019.svg/2560px-Volkswagen_logo_2019.svg.png" },
  { name: "BMW", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/BMW.svg/2048px-BMW.svg.png" },
  { name: "Mercedes", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Mercedes-Benz_logo%2C_2010.svg/2560px-Mercedes-Benz_logo%2C_2010.svg.png" },
  { name: "Audi", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Audi_logo_detail.svg/2560px-Audi_logo_detail.svg.png" },
  { name: "Volvo", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Volvo_logo.svg/2560px-Volvo_logo.svg.png" }
];

const Partners = () => {
  const navigate = useNavigate();

  return (
    <div style={{ backgroundColor: '#ffffff', padding: '80px 0', borderTop: '1px solid #f1f5f9', borderBottom: '1px solid #f1f5f9' }}>
      <div className="container">
        <p style={{ textAlign: 'center', color: '#64748b', fontSize: '13px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '48px' }}>
          Select Your Preferred Car Brand
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
          gap: '24px',
          alignItems: 'center'
        }} className="partners-grid">
          {allPartners.map((partner, i) => (
            <div key={i}
              onClick={() => navigate(`/browse-vehicles?brand=${partner.name}`)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '16px',
                cursor: 'pointer'
              }}
              className="partner-logo-item"
              title={partner.name}
            >
              <img
                src={partner.url}
                alt={partner.name}
                className="brand-logo"
                style={{ maxHeight: '32px', maxWidth: '100%', objectFit: 'contain' }}
              />
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '48px' }}>
           <button onClick={() => navigate('/browse-vehicles')} className="btn-outline" style={{ padding: '0.75rem 2rem', fontSize: '0.9375rem', border: '2px solid #facc15' }}>
              View All 40+ Brands
           </button>
        </div>
      </div>
      <style>{`
        @media (max-width: 640px) {
          .partners-grid {
            grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)) !important;
            gap: 16px !important;
          }
          .partner-logo-item { padding: 12px !important; }
        }
      `}</style>
    </div>
  );
};

export default Partners;
