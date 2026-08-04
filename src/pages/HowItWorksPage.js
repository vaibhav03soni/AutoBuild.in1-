import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { UserPlus, Car, Gavel, Zap, CreditCard } from 'lucide-react';
import '../styles/HowItWorksPage.css';

const HowItWorksPage = () => {
  return (
    <div className="hiw-page">
      <Header />

      <section className="hiw-hero">
        <div className="container">
          <h1>How It Works</h1>
          <p>Transparent, Secure, and Automated. Discover how autobidder.in is revolutionizing the used car market.</p>
        </div>
      </section>

      {/* Step 1: Registration */}
      <section className="hiw-section">
        <div className="container">
          <div className="section-header">
            <UserPlus size={40} color="#facc15" />
            <h2>1. Getting Started</h2>
          </div>
          <div className="hiw-grid">
            <div className="hiw-card">
              <div className="step-num">01</div>
              <h3>Quick Sign-up</h3>
              <p>Register using Mobile OTP, Email, or Social login. It's fast and secure.</p>
            </div>
            <div className="hiw-card">
              <div className="step-num">02</div>
              <h3>KYC Verification</h3>
              <p>Upload your ID documents. Once verified by our team, you're ready to bid or sell.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Step 2: Selling */}
      <section className="hiw-section">
        <div className="container">
          <div className="section-header">
            <Car size={40} color="#facc15" />
            <h2>2. Selling Your Car</h2>
          </div>
          <div className="hiw-grid">
            <div className="hiw-card">
              <div className="step-num">01</div>
              <h3>List Details</h3>
              <p>Add vehicle specs, upload high-quality photos, videos, and documents like RC/Insurance.</p>
            </div>
            <div className="hiw-card">
              <div className="step-num">02</div>
              <h3>Admin Approval</h3>
              <p>Our admins verify vehicle history and documents to ensure quality and prevent fraud.</p>
            </div>
            <div className="hiw-card">
              <div className="step-num">03</div>
              <h3>Go Live</h3>
              <p>Once approved, your auction goes live with your set base price and duration.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Step 3: Bidding & Auto-Bid */}
      <section className="hiw-section">
        <div className="container">
          <div className="section-header">
            <Gavel size={40} color="#facc15" />
            <h2>3. Bidding & Auto-Bid</h2>
          </div>
          <div className="hiw-grid">
            <div className="hiw-card">
              <h3>Real-Time Bidding</h3>
              <p>Join live auctions with a countdown timer. Place bids and see others' activity instantly.</p>
            </div>
            <div className="hiw-card">
              <h3>Live Notifications</h3>
              <p>Get notified instantly if someone outbids you or when an auction is ending.</p>
            </div>
          </div>

          <div className="autobid-feature">
            <div style={{display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px'}}>
              <Zap size={32} color="#facc15" fill="#facc15" />
              <h3>The Auto-Bid Feature (Smart Bidding)</h3>
            </div>
            <p>Don't have time to watch the auction? Set your maximum limit and let our system do the work for you.</p>

            <div className="autobid-example">
              <div className="example-box">
                <strong>Situation:</strong> Current Car Price is ₹5,00,000.
              </div>
              <div className="example-box highlight">
                <strong>Your Setup:</strong> You set a Max Limit of <strong>₹6,00,000</strong> with an Increment of <strong>₹10,000</strong>.
              </div>
              <div className="example-box">
                <strong>Action:</strong> If another user bids ₹5,10,000, our system automatically bids <strong>₹5,20,000</strong> for you.
                This continues until you win or your limit is reached.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Step 4: Closing */}
      <section className="hiw-section">
        <div className="container">
          <div className="section-header">
            <CreditCard size={40} color="#facc15" />
            <h2>4. Payment & Delivery</h2>
          </div>
          <div className="hiw-grid">
            <div className="hiw-card">
              <div className="step-num">01</div>
              <h3>Secure Payment</h3>
              <p>Winners can pay via Wallet, UPI, Cards, or EMI options through our secure gateway.</p>
            </div>
            <div className="hiw-card">
              <div className="step-num">02</div>
              <h3>Vehicle Pickup</h3>
              <p>After payment verification, delivery or pickup is arranged between the buyer and seller.</p>
            </div>
            <div className="hiw-card">
              <div className="step-num">03</div>
              <h3>Ownership Transfer</h3>
              <p>We facilitate the documentation and RTO transfer process to complete the sale.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HowItWorksPage;
