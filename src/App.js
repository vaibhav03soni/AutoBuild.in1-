import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Auctions from './pages/Auctions';
import Download from './pages/Download';
import HowItWorksPage from './pages/HowItWorksPage';
import Login from './pages/Login';
import KYC from './pages/KYC';
import FeaturesPage from './pages/FeaturesPage';
import BrowseVehicles from './pages/BrowseVehicles';
import VehicleDetails from './pages/VehicleDetails';
import UpcomingAuctions from './pages/UpcomingAuctions';
import SellVehicle from './pages/SellVehicle';
import Register from './pages/Register';
import Pricing from './pages/Pricing';
import FAQPage from './pages/FAQPage';
import Blog from './pages/Blog';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsConditions from './pages/TermsConditions';
import RefundPolicy from './pages/RefundPolicy';
import Support from './pages/Support';
import TestimonialsPage from './pages/TestimonialsPage';
import './App.css';

const App = () => {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/auctions" element={<Auctions />} />
          <Route path="/live-auctions" element={<Auctions />} />
          <Route path="/upcoming-auctions" element={<UpcomingAuctions />} />
          <Route path="/browse-vehicles" element={<BrowseVehicles />} />
          <Route path="/vehicle-details/:id" element={<VehicleDetails />} />
          <Route path="/vehicle-details" element={<VehicleDetails />} />
          <Route path="/sell-vehicle" element={<SellVehicle />} />
          <Route path="/download" element={<Download />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/kyc" element={<KYC />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route path="/support" element={<Support />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
