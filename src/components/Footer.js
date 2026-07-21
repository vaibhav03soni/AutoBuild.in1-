import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Share2, MessageCircle, Gavel, Smartphone } from 'lucide-react';
import logo from '../assets/autobulider logo.png';

const Footer = () => {
    return ( <
        footer style = {
            { backgroundColor: '#0f172a', color: '#f1f5f9', paddingTop: '100px', paddingBottom: '40px' }
        } >
        <
        div className = "container" >
        <
        div style = {
            { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '64px', marginBottom: '80px' }
        } >
        <
        div >
        <
        div style = {
            { marginBottom: '24px' }
        } >
        <
        Link to = "/"
        style = {
            { display: 'center', alignItems: 'center', textDecoration: 'none' }
        } >
        <
        img src = { logo }
        alt = "AutoBuild.in Logo"
        style = {
            { height: '40px', width: 'auto', objectFit: 'contain' }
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
            { backgroundColor: '#facc15', width: '32px', height: '32px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }
        } >
        <
        Gavel size = { 18 }
        color = "#0f172a" / >
        <
        /div> <
        span style = {
            { fontSize: '1.5rem', fontWeight: '800', letterSpacing: '-0.025em', color: '#fff' }
        } >
        <
        span style = {
            { color: '#facc15' }
        } > auto < /span>build.in < /
        span > <
        /div> < /
        Link > <
        /div> <
        p style = {
            { color: '#94a3b8', fontSize: '0.9375rem', lineHeight: '1.7', marginBottom: '32px', fontWeight: '500' }
        } >
        India 's premier marketplace for premium used vehicle auctions. We bring transparency and data-driven intelligence to every transaction. < /
        p > <
        div style = {
            { display: 'flex', gap: '16px' }
        } > {
            [Share2, MessageCircle, Smartphone].map((Icon, i) => ( <
                a key = { i }
                href = "#!"
                style = {
                    { background: 'rgba(255,255,255,0.05)', width: '36px', height: '36px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', transition: 'all 0.2s' }
                }
                onMouseEnter = {
                    (e) => {
                        e.currentTarget.style.color = '#0f172a';
                        e.currentTarget.style.background = '#facc15';
                    }
                }
                onMouseLeave = {
                    (e) => {
                        e.currentTarget.style.color = '#94a3b8';
                        e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    }
                } >
                <
                Icon size = { 18 }
                /> < /
                a >
            ))
        } <
        /div> < /
        div >

        <
        div >
        <
        h4 style = {
            { color: '#fff', fontSize: '1rem', fontWeight: '700', marginBottom: '24px', textTransform: 'uppercase', letterSpacing: '0.05em' }
        } > Marketplace < /h4> <
        ul style = {
            { display: 'flex', flexDirection: 'column', gap: '12px', listStyle: 'none' }
        } > {
            [
                { n: 'Browse Vehicles', p: '/browse-vehicles' },
                { n: 'Live Auctions', p: '/auctions' },
                { n: 'Sell Your Vehicle', p: '/sell-vehicle' },
                { n: 'Pricing & Membership', p: '/pricing' },
                { n: 'Upcoming Auctions', p: '/upcoming-auctions' }
            ].map((link, i) => ( <
                li key = { i } > < Link to = { link.p }
                style = {
                    { color: '#94a3b8', textDecoration: 'none', fontSize: '0.9375rem', transition: 'color 0.2s', fontWeight: '600' }
                }
                onMouseEnter = {
                    (e) => e.currentTarget.style.color = '#facc15'
                }
                onMouseLeave = {
                    (e) => e.currentTarget.style.color = '#94a3b8'
                } > { link.n } < /Link></li >
            ))
        } <
        /ul> < /
        div >

        <
        div >
        <
        h4 style = {
            { color: '#fff', fontSize: '1rem', fontWeight: '700', marginBottom: '24px', textTransform: 'uppercase', letterSpacing: '0.05em' }
        } > Company < /h4> <
        ul style = {
            { display: 'flex', flexDirection: 'column', gap: '12px', listStyle: 'none' }
        } > {
            [
                { n: 'About Us', p: '/about' },
                { n: 'Our Blog', p: '/blog' },
                { n: 'Terms & Conditions', p: '/terms-conditions' },
                { n: 'Privacy Policy', p: '/privacy-policy' },
                { n: 'Careers', p: '/about' }
            ].map((link, i) => ( <
                li key = { i } > < Link to = { link.p }
                style = {
                    { color: '#94a3b8', textDecoration: 'none', fontSize: '0.9375rem', transition: 'color 0.2s', fontWeight: '600' }
                }
                onMouseEnter = {
                    (e) => e.currentTarget.style.color = '#facc15'
                }
                onMouseLeave = {
                    (e) => e.currentTarget.style.color = '#94a3b8'
                } > { link.n } < /Link></li >
            ))
        } <
        /ul> < /
        div >

        <
        div >
        <
        h4 style = {
            { color: '#fff', fontSize: '1rem', fontWeight: '700', marginBottom: '24px', textTransform: 'uppercase', letterSpacing: '0.05em' }
        } > Contact Us < /h4> <
        div style = {
            { display: 'flex', flexDirection: 'column', gap: '20px' }
        } >
        <
        div style = {
            { display: 'flex', gap: '12px', color: '#94a3b8', fontSize: '0.9375rem', fontWeight: '500' }
        } >
        <
        MapPin size = { 20 }
        color = "#facc15" / >
        <
        span > Vijay Nagar, Indore, MP - 452010 < /span> < /
        div > <
        div style = {
            { display: 'flex', gap: '12px', color: '#94a3b8', fontSize: '0.9375rem', fontWeight: '500' }
        } >
        <
        Mail size = { 20 }
        color = "#facc15" / >
        <
        span > support @autobuild.in < /span> < /
        div > <
        div style = {
            { display: 'flex', gap: '12px', color: '#94a3b8', fontSize: '0.9375rem', fontWeight: '500' }
        } >
        <
        Phone size = { 20 }
        color = "#facc15" / >
        <
        span > +91 1800 - 123 - 4567 < /span> < /
        div > <
        /div> < /
        div > <
        /div>

        <
        div style = {
            { borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }
        } >
        <
        p style = {
            { color: '#64748b', fontSize: '0.875rem', fontWeight: '600' }
        } > ©2026 autobuild.in.All rights reserved. <
        /p> <
        div style = {
            { display: 'flex', gap: '24px', color: '#64748b', fontSize: '0.875rem', fontWeight: '600' }
        } >
        <
        Link to = "/privacy-policy"
        style = {
            { color: 'inherit', textDecoration: 'none' }
        } > Privacy Policy < /Link> <
        Link to = "/terms-conditions"
        style = {
            { color: 'inherit', textDecoration: 'none' }
        } > Terms of Service < /Link> < /
        div > <
        /div> < /
        div > <
        /footer>
    );
};

export default Footer;