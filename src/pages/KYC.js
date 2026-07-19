import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Upload, CheckCircle, Info } from 'lucide-react';
import '../styles/Auth.css';

const KYC = () => {
  const [status, setStatus] = useState('upload'); // upload, pending, success
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('pending');
    // Simulate auto-approval after 3 seconds for demo
    setTimeout(() => {
      setStatus('success');
    }, 3000);
  };

  return (
    <div className="kyc-page">
      <Header />
      <div className="container" style={{minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div className="auth-container" style={{maxWidth: '600px'}}>

          {status === 'upload' && (
            <>
              <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <h2 style={{ fontSize: '28px', fontWeight: '900', color: '#0f172a', marginBottom: '8px' }}>Complete Your KYC</h2>
                <p style={{ color: '#64748b', fontSize: '14px', fontWeight: '500' }}>Verify your identity to start buying or selling vehicles in Indore.</p>
              </div>
              <form className="auth-form" onSubmit={handleSubmit}>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700', color: '#1e293b', fontSize: '13px' }}>Select ID Document</label>
                  <select style={{width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', outline: 'none', fontWeight: '600'}}>
                    <option>Aadhaar Card</option>
                    <option>PAN Card</option>
                    <option>Driving License</option>
                  </select>
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700', color: '#1e293b', fontSize: '13px' }}>Document Number</label>
                  <input type="text" style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', outline: 'none' }} placeholder="Enter document number" required />
                </div>
                <div style={{ marginBottom: '32px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700', color: '#1e293b', fontSize: '13px' }}>Upload Document Image</label>
                  <div style={{border: '2px dashed #e2e8f0', padding: '32px', textAlign: 'center', borderRadius: '16px', cursor: 'pointer', transition: 'all 0.2s'}} onMouseEnter={(e) => e.currentTarget.style.borderColor = '#facc15'}>
                    <Upload size={32} color="#94a3b8" style={{marginBottom: '12px'}} />
                    <p style={{fontSize: '14px', color: '#64748b', fontWeight: '600'}}>Front and Back view required</p>
                    <input type="file" multiple style={{ display: 'none' }} id="kyc-upload" />
                    <label htmlFor="kyc-upload" style={{ display: 'inline-block', marginTop: '12px', background: '#f1f5f9', padding: '6px 16px', borderRadius: '8px', fontSize: '12px', fontWeight: '700', color: '#1e293b', cursor: 'pointer' }}>Choose Files</label>
                  </div>
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%', height: '56px', borderRadius: '12px' }}>Submit for Verification</button>
              </form>
            </>
          )}

          {status === 'pending' && (
            <div style={{padding: '20px 0'}}>
              <div style={{background: '#fef9c3', color: '#854d0e', padding: '15px', borderRadius: '10px', display: 'flex', gap: '10px', marginBottom: '20px'}}>
                <Info size={20} />
                <p style={{fontSize: '14px', textAlign: 'left'}}><strong>Verification in Progress:</strong> Our team is reviewing your documents. This usually takes 5-10 minutes.</p>
              </div>
              <div className="loading-spinner" style={{width: '40px', height: '40px', border: '4px solid #f1f5f9', borderTopColor: '#facc15', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 20px'}}></div>
              <h3 style={{ fontWeight: '800', color: '#0f172a' }}>Reviewing Documents...</h3>
            </div>
          )}

          {status === 'success' && (
            <div style={{padding: '20px 0'}}>
              <div style={{
                width: '80px',
                height: '80px',
                background: '#f0fdf4',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px',
                color: '#22c55e'
              }}>
                <CheckCircle size={40} />
              </div>
              <h2 style={{color: '#0f172a', fontWeight: '900', fontSize: '28px'}}>Verified Successfully!</h2>
              <p style={{color: '#64748b', margin: '15px 0 30px', fontWeight: '500'}}>Congratulations! Your KYC is approved. You can now participate in live auctions.</p>
              <button className="btn-primary" onClick={() => navigate('/auctions')} style={{width: '100%', height: '56px', borderRadius: '12px'}}>Go to Auctions</button>
            </div>
          )}
        </div>
      </div>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
      <Footer />
    </div>
  );
};

export default KYC;
