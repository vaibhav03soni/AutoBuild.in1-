import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Mail, Phone, MapPin } from 'lucide-react';
import '../styles/Contact.css';

const Contact = () => {
  return (
    <div className="contact-page">
      <Header />
      <div className="contact-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>We're here to help you with any questions or concerns.</p>
        </div>
      </div>

      <section className="contact-section section-padding">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2>Get in Touch</h2>
              <p>Have a question about an auction or need technical support? Fill out the form and our team will get back to you shortly.</p>

              <div className="contact-items">
                <div className="contact-item">
                  <div className="icon-box"><MapPin /></div>
                  <div>
                    <h3>Office Address</h3>
                    <p>123 Auction Street, Vijay Nagar, Indore, MP 452010</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="icon-box"><Phone /></div>
                  <div>
                    <h3>Phone Number</h3>
                    <p>+91 98765 43210</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="icon-box"><Mail /></div>
                  <div>
                    <h3>Email Address</h3>
                    <p>support@autobidder.in</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form-container">
              <form className="contact-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" placeholder="Enter your name" />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" placeholder="Enter your email" />
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <input type="text" placeholder="What is this about?" />
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea rows="5" placeholder="How can we help you?"></textarea>
                </div>
                <button type="submit" className="btn btn-primary btn-block">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Contact;
