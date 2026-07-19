import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const RefundPolicy = () => {
  return (
    <div className="refund-page">
      <Header />
      <main style={{paddingTop: '100px'}}>
        <section className="section-padding">
          <div className="container" style={{maxWidth: '800px'}}>
            <h1 className="section-title">Refund <span className="highlight">Policy</span></h1>
            <div style={{marginTop: '40px', lineHeight: '1.8'}}>
              <p>We want you to be happy with your experience on AutoBidder.in. Please read our refund policy below.</p>
              <h3 style={{marginTop: '30px'}}>1. Auction Deposits</h3>
              <p>Auction deposits are fully refundable if you do not win the auction. Once an auction is won, the deposit is adjusted against the final purchase price.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default RefundPolicy;
