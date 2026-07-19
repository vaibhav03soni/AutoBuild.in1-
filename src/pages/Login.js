import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Login = () => {
  return (
    <div className="login-page">
      <Header />
      <main style={{paddingTop: '100px'}}>
        <section className="section-padding">
          <div className="container">
            <h1 className="section-title" style={{ textAlign: 'center', fontSize: 'clamp(28px, 4vw, 36px)', fontWeight: '900' }}>Log <span className="highlight">In</span></h1>
            <div style={{maxWidth: '440px', width: '100%', margin: '40px auto', padding: 'clamp(24px, 5vw, 40px)', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '24px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)'}}>
              <form>
                <div style={{marginBottom: '20px'}}>
                  <label>Email / Mobile</label>
                  <input type="text" style={{width: '100%', padding: '12px', marginTop: '8px', borderRadius: '8px', border: '1px solid #cbd5e1'}} placeholder="Enter email or mobile" />
                </div>
                <div style={{marginBottom: '20px'}}>
                  <label>Password</label>
                  <input type="password" style={{width: '100%', padding: '12px', marginTop: '8px', borderRadius: '8px', border: '1px solid #cbd5e1'}} placeholder="••••••••" />
                </div>
                <button type="submit" className="btn btn-primary" style={{width: '100%'}}>Sign In</button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Login;
