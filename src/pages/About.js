import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/About.css';

const About = () => {
  return (
    <div className="about-page">
      <Header />
      <div className="about-hero">
        <div className="container">
          <h1>About AutoBidder.in</h1>
          <p>Transforming the way India buys and sells vehicles.</p>
        </div>
      </div>

      <section className="about-content section-padding">
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <h2>Company Introduction</h2>
              <p>AutoBidder.in is a premier online vehicle auction platform dedicated to providing a transparent, efficient, and user-friendly experience for both buyers and sellers across India.</p>

              <h3>Our Mission</h3>
              <p>To democratize the vehicle auction process by leveraging technology, ensuring fair market value and trust for every participant.</p>

              <h3>Our Vision</h3>
              <p>To become India's largest and most trusted marketplace for pre-owned and new vehicle auctions.</p>
            </div>
            <div className="about-image">
               <img src="https://via.placeholder.com/500x400?text=Our+Mission" alt="About Us" />
            </div>
          </div>
        </div>
      </section>

      <section className="why-choose-us section-padding">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose Us?</h2>
          </div>
          <div className="why-grid">
             <div className="why-card">
                <h3>Transparency</h3>
                <p>Real-time bidding with clear history and verified vehicle reports.</p>
             </div>
             <div className="why-card">
                <h3>Wide Reach</h3>
                <p>Connect with thousands of buyers and sellers from all over India.</p>
             </div>
             <div className="why-card">
                <h3>Secure Transactions</h3>
                <p>Multiple layers of security to protect your data and payments.</p>
             </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
