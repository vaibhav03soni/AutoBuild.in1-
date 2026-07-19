import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Testimonials from '../components/Testimonials';

const TestimonialsPage = () => {
  return (
    <div className="testimonials-page">
      <Header />
      <main style={{paddingTop: '100px'}}>
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default TestimonialsPage;
