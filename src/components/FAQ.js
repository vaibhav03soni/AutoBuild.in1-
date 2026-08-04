import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  { question: 'How do I participate in an auction?', answer: 'To participate, you need to register and complete your KYC. Once verified, you can browse live auctions and place bids in real-time.' },
  { question: 'What is Auto Bid technology?', answer: 'Auto Bid technology allows you to set your maximum bid amount in advance. The system automatically places bids on your behalf, only as needed, up to your selected limit. This helps you stay competitive without having to monitor the auction continuously.' },
  { question: 'Are the vehicles inspected?', answer: 'Vehicle details, photographs, and available inspection information are provided to help buyers make informed decisions. Buyers should carefully review the listing information and complete any additional inspection they consider necessary before placing a bid.' },
  { question: 'How do I get paid for my car?', answer: "After your vehicle is sold and the transaction is completed according to AutoBidder's process, the payment is processed through the applicable payment method. You can track the status of your sale and payment from your account." }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section style={{ padding: '80px 0', background: '#ffffff' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h2 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '15px' }}>Frequently Asked Questions</h2>
          <p style={{ color: '#64748b' }}>Everything you need to know about our platform and auctions.</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {faqs.map((faq, index) => (
            <div
              key={index}
              style={{
                borderRadius: '12px',
                border: `1px solid ${activeIndex === index ? '#facc15' : '#f1f5f9'}`,
                background: activeIndex === index ? '#f8fafc' : '#fff',
                overflow: 'hidden',
                transition: 'all 0.2s ease',
                cursor: 'pointer'
              }}
              onClick={() => setActiveIndex(activeIndex === index ? null : index)}
            >
              <div style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#1e293b' }}>{faq.question}</h3>
                <div style={{ color: activeIndex === index ? '#facc15' : '#94a3b8' }}>
                  {activeIndex === index ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
              </div>
              {activeIndex === index && (
                <div style={{ padding: '0 20px 20px', color: '#64748b', fontSize: '14px', lineHeight: '1.6' }}>
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
