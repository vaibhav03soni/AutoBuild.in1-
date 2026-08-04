import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Gavel } from 'lucide-react';
import logo from '../assets/autobulider logo.png';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Browse', path: '/browse-vehicles' },
        { name: 'Auctions', path: '/auctions' },
        { name: 'Sell Car', path: '/sell-vehicle' },
        { name: 'Pricing', path: '/pricing' },
        { name: 'How It Works', path: '/how-it-works' },
    ];

    return ( <
        header style = {
            {
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                zIndex: 1000,
                transition: 'all 0.3s ease',
                backgroundColor: scrolled || isMenuOpen ? 'rgba(255, 255, 255, 0.98)' : 'transparent',
                backdropFilter: scrolled || isMenuOpen ? 'blur(10px)' : 'none',
                borderBottom: scrolled ? '1px solid #e2e8f0' : 'none',
                padding: scrolled ? '0.6rem 0' : '1.1rem 0'
            }
        } >
        <
        div className = "container"
        style = {
            { display: 'flex', justifyContent: 'space-between', alignItems: 'center' }
        } >
        <
        Link to = "/"
        style = {
            { display: 'flex', alignItems: 'center', textDecoration: 'none' }
        } >
        <
        img src = { logo }
        alt = "AutoBidder.in Logo"
        className = "header-logo"
        style = {
            { height: '45px', width: 'auto', objectFit: 'contain' }
        }
        onError = {
            (e) => {
                e.target.src = "/logo192.png";
                e.target.onerror = () => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                };
            }
        }
        /> <
        div style = {
            { display: 'none', alignItems: 'center', gap: '0.75rem' }
        } >
        <
        div style = {
            {
                backgroundColor: '#facc15',
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 6px -1px rgba(250, 204, 21, 0.3)'
            }
        } >
        <
        Gavel size = { 22 }
        color = "#0f172a" / >
        <
        /div> <
        span style = {
            { fontSize: '1.25rem', fontWeight: '800', color: '#0f172a', letterSpacing: '-0.025em' }
        } >
        <
        span style = {
            { color: '#facc15' }
        } > auto < /span>bidder.in < /
        span > <
        /div> < /
        Link >

        { /* Desktop Nav */ } <
        nav style = {
            { display: 'none' }
        }
        className = "desktop-nav" >
        <
        ul style = {
            { display: 'flex', gap: '2rem', listStyle: 'none' }
        } > {
            navLinks.map((link) => ( <
                li key = { link.path } >
                <
                Link to = { link.path }
                style = {
                    {
                        textDecoration: 'none',
                        color: location.pathname === link.path ? '#facc15' : '#1e293b',
                        fontWeight: '700',
                        fontSize: '0.925rem',
                        transition: 'color 0.2s'
                    }
                } > { link.name } <
                /Link> < /
                li >
            ))
        } <
        /ul> < /
        nav >

        <
        div style = {
            { display: 'flex', alignItems: 'center', gap: '1rem' }
        } >
        <
        Link to = "/download"
        className = "btn-outline"
        style = {
            { display: 'none', padding: '0.5rem 1.25rem', fontSize: '0.875rem', border: '2px solid #facc15' }
        }
        id = "header-download-btn" >
        Download App <
        /Link> <
        Link to = "/login"
        style = {
            { textDecoration: 'none', fontWeight: '700', color: '#1e293b', fontSize: '0.875rem' }
        }
        className = "desktop-nav" >
        Login <
        /Link> <
        button onClick = { toggleMenu }
        style = {
            { background: 'transparent', border: 'none', cursor: 'pointer', color: '#1e293b' }
        }
        className = "mobile-toggle" > { isMenuOpen ? < X size = { 28 } /> : <Menu size={28} / > } <
        /button> < /
        div > <
        /div>

        { /* Mobile Menu */ } <
        div style = {
            {
                display: isMenuOpen ? 'block' : 'none',
                position: 'fixed',
                top: scrolled ? '62px' : '78px',
                left: 0,
                width: '100%',
                height: 'calc(100vh - 64px)',
                backgroundColor: '#fff',
                padding: '2rem',
                zIndex: 999
            }
        } >
        <
        ul style = {
            { display: 'flex', flexDirection: 'column', gap: '1.5rem', listStyle: 'none' }
        } > {
            navLinks.map((link) => ( <
                li key = { link.path } >
                <
                Link to = { link.path }
                onClick = { toggleMenu }
                style = {
                    {
                        textDecoration: 'none',
                        color: '#1e293b',
                        fontSize: '1.25rem',
                        fontWeight: '700'
                    }
                } > { link.name } <
                /Link> < /
                li >
            ))
        } <
        hr style = {
            { border: 'none', borderTop: '1px solid #e2e8f0', margin: '0.5rem 0' }
        }
        /> <
        li > < Link to = "/login"
        onClick = { toggleMenu }
        style = {
            { textDecoration: 'none', color: '#1e293b', fontWeight: '600' }
        } > Login < /Link></li >
        <
        li > < Link to = "/download"
        onClick = { toggleMenu }
        style = {
            { textDecoration: 'none', color: '#facc15', fontWeight: '700' }
        } > Download App < /Link></li >
        <
        /ul> < /
        div >

        <
        style > { `
        @media (min-width: 1024px) {
          .desktop-nav { display: block !important; }
          #header-download-btn { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
        @media (max-width: 480px) {
          .header-logo { height: 32px !important; }
        }
      ` } < /style> < /
        header >
    );
};

export default Header;