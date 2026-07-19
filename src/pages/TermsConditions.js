import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const TermsConditions = () => {
  return (
    <div className="terms-page">
      <Header />
      <main style={{paddingTop: '100px'}}>
        <section className="section-padding">
          <div className="container" style={{maxWidth: '800px'}}>
            <h1 className="section-title">Terms & <span className="highlight">Conditions</span></h1>
            <div style={{marginTop: '40px', lineHeight: '1.8'}}>
              <p>By accessing the website at AutoBidder.in, you are agreeing to be bound by these terms of service, all applicable laws and regulations.</p>
              <h3 style={{marginTop: '30px'}}>1. Use License</h3>
              <p>Permission is granted to temporarily download one copy of the materials (information or software) on AutoBidder's website for personal, non-commercial transitory viewing only.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default TermsConditions;
