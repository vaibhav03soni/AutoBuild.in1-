import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import FAQ from '../components/FAQ';

const FAQPage = () => {
  return (
    <div className="faq-page">
      <Header />
      <main style={{paddingTop: '100px'}}>
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default FAQPage;
