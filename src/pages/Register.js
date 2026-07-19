import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { User, Mail, Phone, Lock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Register = () => {
  return (
    <div className="register-page">
      <Header />
      <main style={{paddingTop: '100px', background: '#f8fafc', minHeight: '100vh', display: 'flex', flexDirection: 'column'}}>
        <section style={{ flex: 1, display: 'flex', alignItems: 'center', padding: '60px 0' }}>
          <div className="container">
            <div style={{
              maxWidth: '480px',
              margin: '0 auto',
              background: '#fff',
              padding: 'clamp(24px, 5vw, 48px)',
              borderRadius: '32px',
              boxShadow: '0 20px 50px rgba(0,0,0,0.05)',
              border: '1px solid #f1f5f9'
            }}>
              <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <h1 style={{ fontSize: '28px', fontWeight: '900', color: '#0f172a', marginBottom: '8px' }}>Create <span className="highlight">Account</span></h1>
                <p style={{ color: '#64748b', fontSize: '14px', fontWeight: '500' }}>Join Indore's premier vehicle auction platform</p>
              </div>

              <form>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700', color: '#1e293b', fontSize: '13px' }}>Full Name</label>
                  <div style={{ position: 'relative' }}>
                    <div style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}>
                      <User size={18} />
                    </div>
                    <input type="text" style={{ width: '100%', padding: '14px 14px 14px 48px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', outline: 'none' }} placeholder="Enter full name" />
                  </div>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700', color: '#1e293b', fontSize: '13px' }}>Email Address</label>
                  <div style={{ position: 'relative' }}>
                    <div style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}>
                      <Mail size={18} />
                    </div>
                    <input type="email" style={{ width: '100%', padding: '14px 14px 14px 48px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', outline: 'none' }} placeholder="Enter email address" />
                  </div>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700', color: '#1e293b', fontSize: '13px' }}>Mobile Number</label>
                  <div style={{ position: 'relative' }}>
                    <div style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}>
                      <Phone size={18} />
                    </div>
                    <input type="tel" style={{ width: '100%', padding: '14px 14px 14px 48px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', outline: 'none' }} placeholder="+91 98765 43210" />
                  </div>
                </div>

                <div style={{ marginBottom: '32px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700', color: '#1e293b', fontSize: '13px' }}>Create Password</label>
                  <div style={{ position: 'relative' }}>
                    <div style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}>
                      <Lock size={18} />
                    </div>
                    <input type="password" style={{ width: '100%', padding: '14px 14px 14px 48px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', outline: 'none' }} placeholder="••••••••" />
                  </div>
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', padding: '16px', borderRadius: '12px' }}>
                  Sign Up Now <ArrowRight size={18} style={{ marginLeft: '10px' }} />
                </button>
              </form>

              <div style={{ marginTop: '32px', textAlign: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '24px' }}>
                <p style={{ color: '#64748b', fontSize: '14px', fontWeight: '500' }}>
                  Already have an account? <Link to="/login" style={{ color: '#facc15', fontWeight: '800', textDecoration: 'none' }}>Log In</Link>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Register;
