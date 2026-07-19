import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ArrowRight } from 'lucide-react';

const Blog = () => {
  return (
    <div className="blog-page">
      <Header />
      <main style={{paddingTop: '100px', background: '#f8fafc'}}>
        <section style={{ padding: '80px 0' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '64px' }}>
              <h1 style={{ fontSize: 'clamp(32px, 5vw, 42px)', fontWeight: '900', color: '#0f172a', marginBottom: '16px' }}>Latest <span className="highlight">Blog</span> Posts</h1>
              <p style={{ color: '#64748b', fontSize: '1.125rem', fontWeight: '500' }}>Stay updated with the latest trends in the Indore car market.</p>
            </div>

            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px'}}>
              {[1, 2, 3].map(i => (
                <div key={i} style={{background: '#fff', border: '1px solid #f1f5f9', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 10px 25px rgba(0,0,0,0.05)'}}>
                  <div style={{height: '220px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <img src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=400" alt="Blog" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{padding: '24px'}}>
                    <div style={{ color: '#facc15', fontSize: '12px', fontWeight: '800', textTransform: 'uppercase', marginBottom: '12px' }}>Car Buying Guide</div>
                    <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#0f172a', marginBottom: '12px' }}>Buying your first car at auction in Indore</h3>
                    <p style={{color: '#64748b', marginBottom: '24px', lineHeight: '1.6', fontSize: '15px'}}>Learn the tips and tricks to get the best deal on your next premium vehicle...</p>
                    <button style={{color: '#0f172a', fontWeight: '800', border: 'none', background: 'none', padding: 0, display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer'}}>Read More <ArrowRight size={18} color="#facc15" /></button>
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

export default Blog;
