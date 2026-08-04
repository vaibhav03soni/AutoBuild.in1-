import React from 'react';
import { useNavigate } from 'react-router-dom';

const allPartners = [
    { name: 'Toyota', url: 'https://cdn.simpleicons.org/toyota' },
    { name: 'Honda', url: 'https://cdn.simpleicons.org/honda' },
    { name: 'Hyundai', url: 'https://cdn.simpleicons.org/hyundai' },
    { name: 'Tata Motors', url: 'https://cdn.simpleicons.org/tata' },
    { name: 'Mahindra', url: 'https://cdn.simpleicons.org/mahindra' },
    { name: 'Maruti Suzuki', url: 'https://cdn.simpleicons.org/suzuki' },
    { name: 'Kia', url: 'https://cdn.simpleicons.org/kia' },
    { name: 'MG Motor', url: 'https://cdn.simpleicons.org/mg' },
    { name: 'Nissan', url: 'https://cdn.simpleicons.org/nissan' },
    { name: 'Renault', url: 'https://cdn.simpleicons.org/renault' },
    { name: 'Skoda', url: 'https://cdn.simpleicons.org/skoda' },
    { name: 'Volkswagen', url: 'https://cdn.simpleicons.org/volkswagen' },
    { name: 'BMW', url: 'https://cdn.simpleicons.org/bmw' },
    { name: 'Mercedes-Benz', url: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/mercedes.svg' },
    { name: 'Audi', url: 'https://cdn.simpleicons.org/audi' },
    { name: 'Ford Motor Company', url: 'https://cdn.simpleicons.org/ford' },
    { name: 'Chevrolet', url: 'https://cdn.simpleicons.org/chevrolet' },
    { name: 'Jeep', url: 'https://cdn.simpleicons.org/jeep' },
    { name: 'Volvo', url: 'https://cdn.simpleicons.org/volvo' },
    { name: 'Lexus', url: 'https://img.icons8.com/color/256/lexus.png' },
];

const Partners = () => {
    const navigate = useNavigate();

    return (
        <div style={{
            backgroundColor: '#ffffff',
            padding: '80px 0',
            borderTop: '1px solid #f1f5f9',
            borderBottom: '1px solid #f1f5f9',
        }}>
            <div className="container">
                <p style={{
                    textAlign: 'center',
                    color: '#64748b',
                    fontSize: '13px',
                    fontWeight: '800',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    marginBottom: '48px',
                }}>
                    Select Your Preferred Car Brand
                </p>

                <div className="partners-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
                    gap: '24px',
                    alignItems: 'center',
                }}>
                    {allPartners.map((partner) => (
                        <button
                            key={partner.name}
                            onClick={() => navigate(`/browse-vehicles?brand=${encodeURIComponent(partner.name)}`)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: '16px',
                                cursor: 'pointer',
                                border: 'none',
                                background: 'transparent',
                                textAlign: 'center',
                            }}
                            className="partner-logo-item"
                            title={partner.name}
                        >
                            <img
                                src={partner.url}
                                alt={partner.name}
                                className="brand-logo"
                                loading="lazy"
                                style={{
                                    maxHeight: '42px',
                                    maxWidth: '100%',
                                    objectFit: 'contain',
                                    display: 'block',
                                }}
                            />
                        </button>
                    ))}
                </div>

                <div style={{ textAlign: 'center', marginTop: '48px' }}>
                    <button
                        onClick={() => navigate('/browse-vehicles')}
                        className="btn-outline"
                        style={{
                            padding: '0.75rem 2rem',
                            fontSize: '0.9375rem',
                            border: '2px solid #facc15',
                            background: 'transparent',
                            cursor: 'pointer',
                        }}
                    >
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
