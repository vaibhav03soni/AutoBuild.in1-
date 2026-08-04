import React, { useMemo, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Partners from '../components/Partners';
import { Search, Filter } from 'lucide-react';

const vehicleInventory = [
    { id: 1, brand: 'Toyota', model: 'Innova Crysta', year: 2019, price: '₹18,50,000', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800' },
    { id: 2, brand: 'Honda', model: 'City', year: 2020, price: '₹11,20,000', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800' },
    { id: 3, brand: 'Hyundai', model: 'Creta', year: 2021, price: '₹13,80,000', image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c3d9?auto=format&fit=crop&q=80&w=800' },
    { id: 4, brand: 'Tata Motors', model: 'Nexon', year: 2022, price: '₹10,60,000', image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=800' },
    { id: 5, brand: 'Mahindra', model: 'Thar', year: 2020, price: '₹14,20,000', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800' },
    { id: 6, brand: 'Maruti Suzuki', model: 'Swift', year: 2021, price: '₹6,20,000', image: 'https://images.unsplash.com/photo-1541443131876-44b03de101c5?auto=format&fit=crop&q=80&w=800' },
    { id: 7, brand: 'Kia', model: 'Seltos', year: 2021, price: '₹13,50,000', image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80&w=800' },
    { id: 8, brand: 'MG Motor', model: 'Hector', year: 2020, price: '₹15,90,000', image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=800' },
];

const BrowseVehicles = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const selectedBrand = searchParams.get('brand') || '';

    const filteredVehicles = useMemo(() => {
        let results = vehicleInventory;

        if (selectedBrand) {
            results = results.filter((vehicle) => vehicle.brand.toLowerCase() === selectedBrand.toLowerCase());
        }

        if (searchTerm.trim()) {
            const normalized = searchTerm.trim().toLowerCase();
            results = results.filter((vehicle) =>
                `${vehicle.brand} ${vehicle.model} ${vehicle.year}`.toLowerCase().includes(normalized)
            );
        }

        return results;
    }, [selectedBrand, searchTerm]);

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };

    const clearBrandFilter = () => {
        searchParams.delete('brand');
        setSearchParams(searchParams);
    };

    return (
        <div className="browse-vehicles-page">
            <Header />
            <main style={{ paddingTop: '100px' }}>
                <section className="section-padding">
                    <div className="container">
                        <h1 className="section-title" style={{ textAlign: 'center', marginBottom: '40px' }}>
                            Browse <span className="highlight">Vehicles</span>
                        </h1>

                        <div style={{
                            display: 'flex',
                            gap: '15px',
                            maxWidth: '800px',
                            margin: '0 auto 30px',
                            background: '#fff',
                            padding: '12px 24px',
                            borderRadius: '16px',
                            boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
                            border: '1px solid #f1f5f9'
                        }}>
                            <Search color="#64748b" />
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={handleSearchChange}
                                placeholder="Search by brand, model or year..."
                                style={{ flex: 1, border: 'none', outline: 'none', fontSize: '16px' }}
                            />
                            <button
                                type="button"
                                onClick={() => navigate('/browse-vehicles')}
                                style={{
                                    background: 'transparent',
                                    border: 'none',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    color: '#0f172a',
                                    fontWeight: '700'
                                }}
                            >
                                <Filter size={20} /> Filters
                            </button>
                        </div>

                        <Partners />

                        <div style={{ marginTop: '40px', width: '100%' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '24px' }}>
                                <div>
                                    {selectedBrand ? (
                                        <h2 style={{ margin: 0, fontSize: '24px' }}>
                                            Showing {filteredVehicles.length} listing {filteredVehicles.length !== 1 ? 's' : ''} for <span style={{ color: '#f59e0b' }}>{selectedBrand}</span>
                                        </h2>
                                    ) : (
                                        <h2 style={{ margin: 0, fontSize: '24px' }}>All available listings</h2>
                                    )}
                                </div>
                                {selectedBrand && (
                                    <button
                                        type="button"
                                        onClick={clearBrandFilter}
                                        style={{ border: '1px solid #e2e8f0', background: '#ffffff', borderRadius: '12px', padding: '10px 18px', cursor: 'pointer', color: '#0f172a' }}
                                    >
                                        Clear Brand Filter
                                    </button>
                                )}
                            </div>

                            {filteredVehicles.length > 0 ? (
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '24px' }}>
                                    {filteredVehicles.map((vehicle) => (
                                        <div key={vehicle.id} style={{ background: '#ffffff', borderRadius: '24px', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 15px 40px rgba(15, 23, 42, 0.05)' }}>
                                            <div style={{ width: '100%', height: '200px', overflow: 'hidden' }}>
                                                <img
                                                    src={vehicle.image}
                                                    alt={`${vehicle.brand} ${vehicle.model}`}
                                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                                />
                                            </div>
                                            <div style={{ padding: '20px' }}>
                                                <p style={{ margin: 0, color: '#64748b', fontWeight: 700, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.12em' }}>{vehicle.brand}</p>
                                                <h3 style={{ margin: '12px 0 8px', fontSize: '20px', color: '#0f172a' }}>{vehicle.model}</h3>
                                                <p style={{ margin: '0 0 16px', color: '#64748b' }}>{vehicle.year} • {vehicle.price}</p>
                                                <button
                                                    type="button"
                                                    onClick={() => navigate(`/vehicle-details/${vehicle.id}`)}
                                                    className="btn-primary"
                                                    style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: 'none', cursor: 'pointer' }}
                                                >
                                                    View Details
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div style={{ textAlign: 'center', padding: '60px 20px', background: '#f8fafc', borderRadius: '24px', border: '1px dashed #e2e8f0' }}>
                                    <h3 style={{ color: '#64748b', marginBottom: '12px' }}>No listings match your selection yet.</h3>
                                    <p style={{ color: '#94a3b8' }}>Try another brand, clear the filter, or use the search box.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default BrowseVehicles;
