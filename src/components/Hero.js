import React from 'react';
import { Star, ArrowRight, Smartphone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/autobulider logo.png';

const Hero = () => {
    const navigate = useNavigate();

    return ( <
        section style = {
            {
                position: 'relative',
                padding: '120px 0 60px',
                overflow: 'hidden',
                background: 'radial-gradient(circle at top right, rgba(250, 204, 21, 0.1), transparent), #ffffff'
            }
        }
        id = "hero-section" > { /* Background Decor */ } <
        div style = {
            {
                position: 'absolute',
                top: '-15%',
                right: '-10%',
                width: '60%',
                height: '90%',
                background: 'linear-gradient(135deg, rgba(250, 204, 21, 0.05) 0%, rgba(250, 204, 21, 0.02) 100%)',
                borderRadius: '200px',
                transform: 'rotate(-15deg)',
                zIndex: 0
            }
        } > < /div>

        <
        div className = "container"
        style = {
            { position: 'relative', zIndex: 1 }
        } >
        <
        div style = {
            {
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '40px',
                alignItems: 'center'
            }
        }
        className = "hero-grid" >

        <
        div className = "animate-fade-in hero-content" >
        <
        div style = {
            { display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#fef9c3', padding: '6px 14px', borderRadius: '100px', color: '#854d0e', fontSize: '13px', fontWeight: '800', marginBottom: '24px' }
        } >
        <
        span style = {
            { display: 'flex', width: '8px', height: '8px', background: '#facc15', borderRadius: '50%' }
        } > < /span>
        India 's #1 Car Bidding Platform < /
        div > <
        h1 style = {
            {
                fontSize: 'clamp(32px, 6vw, 68px)',
                fontWeight: '900',
                lineHeight: '1.1',
                letterSpacing: '-0.03em',
                marginBottom: '24px',
                color: '#0f172a'
            }
        } >
        Maximize Your < br / >
        <
        span className = "highlight"
        style = {
            { color: '#facc15' }
        } > Car Value < /span> < /
        h1 > <
        p style = {
            {
                fontSize: '1.125rem',
                color: '#475569',
                marginBottom: '40px',
                maxWidth: '540px',
                lineHeight: '1.7',
                fontWeight: '500'
            }
        }
        className = "hero-description" >
        Join the most transparent and AI - driven marketplace
        for premium used cars in India.Buy or sell with confidence on autobuild.in. <
        /p>

        <
        div style = {
            { display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }
        }
        className = "hero-actions" >
        <
        button className = "btn-primary"
        onClick = {
            () => navigate('/sell-vehicle')
        }
        style = {
            { padding: '1rem 2rem', fontSize: '1rem' }
        } >
        Start Selling Now < ArrowRight size = { 20 }
        style = {
            { marginLeft: '10px' }
        }
        /> < /
        button > <
        button className = "btn-outline"
        onClick = {
            () => navigate('/download')
        }
        style = {
            { padding: '1rem 2rem', fontSize: '1rem', background: '#fff' }
        } >
        <
        Smartphone size = { 20 }
        style = {
            { marginRight: '10px' }
        }
        /> Download App < /
        button > <
        /div>

        <
        div style = {
            { marginTop: '56px', display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }
        }
        className = "hero-stats" >
        <
        div style = {
            {
                background: '#fff',
                padding: '12px 24px',
                borderRadius: '16px',
                boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                border: '1px solid #f1f5f9'
            }
        } >
        <
        div style = {
            { display: 'flex', color: '#facc15' }
        } > {
            [1, 2, 3, 4, 5].map(i => < Star key = { i }
                size = { 16 }
                fill = "currentColor" / > )
        } <
        /div> <
        span style = {
            { fontWeight: '800', fontSize: '14px', color: '#0f172a' }
        } > 4.8 / 5 on Trustpilot < /span> < /
        div > <
        div style = {
            { height: '40px', width: '1px', background: '#e2e8f0' }
        }
        className = "stat-divider" > < /div> <
        div style = {
            { fontSize: '14px', color: '#64748b', fontWeight: '500' }
        } >
        <
        span style = {
            { fontWeight: '800', color: '#0f172a' }
        } > 5 M + < /span> Active Users < /
        div > <
        /div> < /
        div >

        <
        div style = {
            { position: 'relative', display: 'flex', justifyContent: 'center' }
        }
        className = "hero-image" > { /* Professional iPhone Mockup */ } <
        div style = {
            {
                width: 'clamp(260px, 30vw, 300px)',
                height: 'clamp(520px, 60vw, 610px)',
                backgroundColor: '#0f172a',
                borderRadius: '44px',
                padding: '12px',
                position: 'relative',
                boxShadow: '0 50px 100px -20px rgba(15, 23, 42, 0.25), 0 30px 60px -30px rgba(0, 0, 0, 0.3)',
                border: '1px solid rgba(255,255,255,0.1)'
            }
        } >
        <
        div style = {
            { position: 'absolute', top: '0', left: '50%', transform: 'translateX(-50%)', width: '120px', height: '30px', background: '#0f172a', borderBottomLeftRadius: '20px', borderBottomRightRadius: '20px', zIndex: 10 }
        } > < /div>

        <
        div style = {
            { width: '100%', height: '100%', background: '#fff', borderRadius: '34px', overflow: 'hidden', position: 'relative', display: 'flex', flexDirection: 'column' }
        } >
        <
        div style = {
            { height: '40px', padding: '0 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', fontWeight: '700' }
        } >
        <
        span > 9: 41 < /span> <
        div style = {
            { display: 'flex', gap: '4px' }
        } > 📶🛜🔋 < /div> < /
        div >

        <
        div style = {
            { padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }
        } >
        <
        div style = {
            { display: 'flex', justifyContent: 'space-between', alignItems: 'center' }
        } >
        <
        img src = { logo }
        alt = "logo"
        style = {
            { height: '18px', width: 'auto' }
        }
        /> <
        div style = {
            { width: '32px', height: '32px', borderRadius: '50%', background: '#f1f5f9' }
        } > < /div> < /
        div >

        <
        div style = {
            { background: 'linear-gradient(135deg, #0f172a, #1e293b)', borderRadius: '20px', padding: '20px', color: '#fff', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }
        } >
        <
        div style = {
            { fontSize: '10px', opacity: 0.8, textTransform: 'uppercase', fontWeight: '700', color: '#facc15' }
        } > Hot Auction < /div> <
        div style = {
            { fontSize: '18px', fontWeight: '800', marginTop: '4px' }
        } > Lamborghini Urus < /div> <
        div style = {
            { fontSize: '14px', fontWeight: '600', marginTop: '8px' }
        } > Current: ₹4.2 Cr < /div> <
        div style = {
            { height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', marginTop: '12px' }
        } >
        <
        div style = {
            { width: '70%', height: '100%', background: '#facc15', borderRadius: '2px' }
        } > < /div> < /
        div > <
        /div>

        <
        p style = {
            { fontSize: '12px', fontWeight: '800', color: '#0f172a' }
        } > Nearby Vehicles < /p> { [1, 2, 3].map(i => ( <
            div key = { i }
            style = {
                { display: 'flex', gap: '12px', alignItems: 'center', background: '#f8fafc', padding: '12px', borderRadius: '16px', border: '1px solid #f1f5f9' }
            } >
            <
            div style = {
                { width: '50px', height: '40px', borderRadius: '10px', background: '#e2e8f0' }
            } > < /div> <
            div style = {
                { flex: 1 }
            } >
            <
            div style = {
                { width: '80%', height: '8px', background: '#cbd5e1', borderRadius: '4px' }
            } > < /div> <
            div style = {
                { width: '40%', height: '6px', background: '#e2e8f0', borderRadius: '3px', marginTop: '6px' }
            } > < /div> < /
            div > <
            div style = {
                { width: '20px', height: '20px', borderRadius: '50%', border: '2px solid #facc15' }
            } > < /div> < /
            div >
        ))
    }

    <
    button style = {
            { marginTop: 'auto', background: '#facc15', color: '#0f172a', border: 'none', padding: '14px', borderRadius: '16px', fontWeight: '800', fontSize: '14px' }
        } > Explore All < /button> < /
        div >

        <
        div style = {
            { height: '24px', display: 'flex', justifyContent: 'center', alignItems: 'center' }
        } >
        <
        div style = {
            { width: '100px', height: '4px', background: '#e2e8f0', borderRadius: '2px' }
        } > < /div> < /
        div > <
        /div> < /
        div >

        <
        div style = {
            {
                position: 'absolute',
                top: '20%',
                left: '-20px',
                background: '#fff',
                padding: '12px 20px',
                borderRadius: '16px',
                boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)',
                border: '1px solid #f1f5f9',
                zIndex: 11
            }
        }
    className = "animate-up" >
        <
        div style = {
            { color: '#059669', fontWeight: '800', fontSize: '16px' }
        } > +₹2.5 L < /div> <
    div style = {
            { fontSize: '10px', color: '#64748b', fontWeight: '600' }
        } > Above Market Value < /div> < /
        div > <
        /div>

    <
    /div> < /
    div > <
        style > { `
        @media (max-width: 1024px) {
          .hero-grid { gap: 40px !important; }
        }
        @media (max-width: 768px) {
          #hero-section { padding: 100px 0 40px !important; }
          .hero-content { text-align: center; }
          .hero-description { margin-left: auto; margin-right: auto; }
          .hero-actions { justify-content: center; }
          .hero-stats { justify-content: center; }
          .stat-divider { display: none !important; }
        }
      ` } < /style> < /
        section >
);
};

export default Hero;