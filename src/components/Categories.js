import React from 'react';
import '../styles/Categories.css';

const cats = [
  { name: 'Hatchback', image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=400' },
  { name: 'Sedan', image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=400' },
  { name: 'SUV', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=400' },
  { name: 'Luxury', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=400' },
  { name: 'Electric', image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=400' },
  { name: 'Commercial', image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=400' },
];

const Categories = () => {
  return (
    <section className="categories">
      <div className="container">
        <div className="section-header">
          <h2>Vehicle Categories</h2>
          <p>Explore a wide range of vehicles across all categories.</p>
        </div>
        <div className="categories-grid">
          {cats.map((cat, index) => (
            <div className="cat-card" key={index}>
              <img src={cat.image} alt={cat.name} />
              <h3>{cat.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
