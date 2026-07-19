import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Partners from '../components/Partners';
import AppShowcase from '../components/AppShowcase';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';
import LiveAuctions from '../components/LiveAuctions';
import DownloadSection from '../components/DownloadSection';

const Home = () => {
  return (
    <div className="home-page">
      <Header />
      <main>
        <Hero />
        <Partners />
        <AppShowcase />
        <LiveAuctions />
        <Features />
        <DownloadSection />
        <CTA />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
