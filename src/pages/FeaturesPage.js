import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import {
  Layout, Search, Gavel,
  Upload, Shield, Star
} from 'lucide-react';
import '../styles/Features.css';

const allFeatures = [
  {
    category: "Authentication & Security",
    icon: <Shield className="highlight" />,
    items: [
      { title: "User Registration & Login", desc: "OTP-based mobile login, Google integration, and secure KYC verification." },
      { title: "Security & Privacy", desc: "JWT Authentication, SSL encryption, and multi-level fraud protection." }
    ]
  },
  {
    category: "Bidding Experience",
    icon: <Gavel className="highlight" />,
    items: [
      { title: "Live Auctions", desc: "Real-time bidding with live timers, highest bid updates, and instant status." },
      { title: "Auto Bid System", desc: "Set your max budget and let our AI-powered engine bid for you incrementally." },
      { title: "Anti-Sniping", desc: "Automatic auction extension for last-minute bids to ensure fair play." }
    ]
  },
  {
    category: "Vehicle Discovery",
    icon: <Search className="highlight" />,
    items: [
      { title: "Advanced Search", desc: "Filter by brand, model, fuel type, transmission, ownership, and location." },
      { title: "Premium Visuals", desc: "360° vehicle views, high-quality videos, and detailed inspection reports." },
      { title: "AI Price Estimation", desc: "Smart price suggestions based on market data and vehicle condition." }
    ]
  },
  {
    category: "User Utilities",
    icon: <Layout className="highlight" />,
    items: [
      { title: "Personalized Dashboard", desc: "Access live auctions, recommended cars, and recent deals in one place." },
      { title: "Wallet & Payments", desc: "Integrated wallet for bidding deposits and multi-channel payments (UPI, EMI, Cards)." },
      { title: "Real-time Notifications", desc: "Get alerted when you're outbid, or when an auction is ending soon." }
    ]
  },
  {
    category: "Seller Tools",
    icon: <Upload className="highlight" />,
    items: [
      { title: "Seller Dashboard", desc: "Track earnings, manage active auctions, and view sold vehicle history." },
      { title: "Easy Listing", desc: "Upload vehicle documents, photos, and schedule auctions with a few clicks." }
    ]
  },
  {
    category: "Admin & Premium",
    icon: <Star className="highlight" />,
    items: [
      { title: "Admin Panel", desc: "Full control over verification, monitoring, and platform revenue management." },
      { title: "Premium Plans", desc: "Exclusive dealer plans, featured listings, and referral rewards." }
    ]
  }
];

const FeaturesPage = () => {
  return (
    <div className="features-page">
      <Header />
      <main style={{paddingTop: '100px'}}>
        <section className="features-hero" style={{textAlign: 'center', padding: '60px 20px', background: '#f8fafc'}}>
          <div className="container">
            <h1 style={{fontSize: '42px', marginBottom: '20px'}}>Platform <span className="highlight">Features</span></h1>
            <p style={{fontSize: '18px', color: '#64748b', maxWidth: '800px', margin: '0 auto'}}>
              autobidder.in is packed with powerful tools to make your car buying and selling experience transparent, secure, and efficient.
            </p>
          </div>
        </section>

        <section className="features-list section-padding">
          <div className="container">
            <div className="features-category-grid">
              {allFeatures.map((cat, idx) => (
                <div key={idx} className="feature-category-block" style={{marginBottom: '50px'}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '30px'}}>
                    {cat.icon}
                    <h2 style={{fontSize: '24px'}}>{cat.category}</h2>
                  </div>
                  <div className="features-grid" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px'}}>
                    {cat.items.map((item, iidx) => (
                      <div key={iidx} className="feature-card" style={{padding: '30px', background: '#fff', borderRadius: '15px', border: '1px solid #e2e8f0'}}>
                        <h3 style={{fontSize: '18px', marginBottom: '12px', color: '#1e293b'}}>{item.title}</h3>
                        <p style={{color: '#64748b', lineHeight: '1.6'}}>{item.desc}</p>
                      </div>
                    ))}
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

export default FeaturesPage;
