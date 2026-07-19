import React from 'react';
import '../styles/Categories.css';

const cats = [
  { name: 'Hatchback', image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=400' },
  { name: 'Sedan', image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=400' },
  { name: 'SUV', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=400' },
  { name: 'Luxury', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=400' },
  { name: 'Electric', image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=400' },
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
