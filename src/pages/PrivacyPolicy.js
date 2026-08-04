import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const PrivacyPolicy = () => {
    return (
        <div className="privacy-page">
            <Header />
            <main style={{ paddingTop: '100px', background: '#f8fafc' }}>
                <section style={{ padding: '80px 0' }}>
                    <div className="container" style={{ maxWidth: '840px' }}>
                        <div style={{ background: '#fff', padding: 'clamp(24px, 5vw, 60px)', borderRadius: '32px', boxShadow: '0 20px 50px rgba(0,0,0,0.05)', border: '1px solid #f1f5f9' }}>
                            <h1 style={{ fontSize: 'clamp(28px, 4vw, 36px)', fontWeight: '900', color: '#0f172a', marginBottom: '32px' }}>
                                Privacy <span className="highlight">Policy</span>
                            </h1>

                            <div style={{ lineHeight: '1.8', color: '#475569' }}>
                                <p style={{ marginBottom: '24px' }}>
                                    <strong>Last Updated:</strong> July 21, 2026
                                </p>

                                <p style={{ marginBottom: '24px' }}>
                                    Welcome to <strong>autobidder.in</strong>. Your privacy is important to us. This Privacy Policy explains how we collect, use, store, and disclose your personal information when you use our App.
                                </p>

                                <h3 style={{ color: '#0f172a', fontSize: '20px', fontWeight: '800', marginTop: '40px', marginBottom: '16px' }}>
                                    1. Information We Collect
                                </h3>
                                <p style={{ marginBottom: '16px' }}><strong>Personal Information:</strong></p>
                                <ul style={{ marginBottom: '24px' }}>
                                    <li>Full name, phone number, and email address</li>
                                    <li>Government-issued ID details (Aadhaar, PAN, Driving Licence, Passport)</li>
                                    <li>Address and contact information</li>
                                    <li>Profile photo and selfie for KYC verification</li>
                                </ul>

                                <p style={{ marginBottom: '16px' }}><strong>Vehicle and Transaction Data:</strong></p>
                                <ul style={{ marginBottom: '24px' }}>
                                    <li>Vehicle registration numbers and RC details</li>
                                    <li>Auction bids, purchase history, and listing details</li>
                                    <li>Bank account details for payment and payout processing</li>
                                    <li>Uploaded documents such as RC, insurance, NOC, and invoices</li>
                                </ul>

                                <p style={{ marginBottom: '24px' }}><strong>Device and Usage Data:</strong></p>
                                <ul style={{ marginBottom: '24px' }}>
                                    <li>Device model, operating system, and unique identifiers</li>
                                    <li>App usage patterns, screens visited, and session duration</li>
                                    <li>IP address and approximate location</li>
                                    <li>Push notification tokens</li>
                                </ul>

                                <h3 style={{ color: '#0f172a', fontSize: '20px', fontWeight: '800', marginTop: '40px', marginBottom: '16px' }}>
                                    2. How We Use Your Information
                                </h3>
                                <ul style={{ marginBottom: '24px' }}>
                                    <li>Create and manage your account</li>
                                    <li>Facilitate vehicle auctions, buying, and selling</li>
                                    <li>Process payments, payouts, and refunds</li>
                                    <li>Verify your identity through KYC as required by law</li>
                                    <li>Send transaction confirmations, OTPs, and service updates</li>
                                    <li>Improve the App and personalize your experience</li>
                                    <li>Prevent fraud, money laundering, and abusive behavior</li>
                                    <li>Comply with legal and regulatory obligations</li>
                                    <li>Send marketing communications only with your consent</li>
                                </ul>
                                <p style={{ marginBottom: '24px' }}>
                                    We do not use your personal data for automated decision-making that significantly affects your legal rights.
                                </p>

                                <h3 style={{ color: '#0f172a', fontSize: '20px', fontWeight: '800', marginTop: '40px', marginBottom: '16px' }}>
                                    3. Information Sharing
                                </h3>
                                <p style={{ marginBottom: '16px' }}><strong>Service Providers:</strong></p>
                                <ul style={{ marginBottom: '24px' }}>
                                    <li>Payment gateways for transaction processing</li>
                                    <li>SMS and OTP providers for authentication</li>
                                    <li>Cloud storage providers for secure hosting</li>
                                    <li>Inspection partners for vehicle assessments</li>
                                </ul>
                                <p style={{ marginBottom: '16px' }}><strong>Legal and Regulatory Bodies:</strong></p>
                                <ul style={{ marginBottom: '24px' }}>
                                    <li>Government agencies when required by law</li>
                                    <li>Courts or law enforcement with valid legal process</li>
                                    <li>RTO offices for vehicle transfer facilitation</li>
                                </ul>
                                <p style={{ marginBottom: '24px' }}>
                                    <strong>Business Transfers:</strong> If AutoBidder is involved in a merger, acquisition, or sale of assets, user data may be transferred to the new owner with appropriate safeguards.
                                </p>
                                <p style={{ marginBottom: '24px' }}>
                                    Third parties that receive your data are contractually obligated to protect it and use it only for the purposes specified by AutoBidder.
                                </p>

                                <h3 style={{ color: '#0f172a', fontSize: '20px', fontWeight: '800', marginTop: '40px', marginBottom: '16px' }}>
                                    4. Data Security
                                </h3>
                                <ul style={{ marginBottom: '24px' }}>
                                    <li>Encryption of sensitive data in transit and at rest</li>
                                    <li>Secure storage for personal and financial information</li>
                                    <li>Regular security assessments and audits</li>
                                    <li>Access controls limiting data access to authorized personnel</li>
                                    <li>OTP verification and multi-factor authentication for account access</li>
                                    <li>Automatic session timeout after periods of inactivity</li>
                                </ul>
                                <p style={{ marginBottom: '24px' }}>
                                    While we work to protect your data, no system is completely secure. Use a strong, unique password and never share your OTP with anyone.
                                </p>

                                <h3 style={{ color: '#0f172a', fontSize: '20px', fontWeight: '800', marginTop: '40px', marginBottom: '16px' }}>
                                    5. Data Retention
                                </h3>
                                <p style={{ marginBottom: '24px' }}>
                                    We retain your personal data only as long as necessary for the purposes described in this policy, or as required by law.
                                </p>
                                <ul style={{ marginBottom: '24px' }}>
                                    <li>While your account is active</li>
                                    <li>To fulfill contractual or legal obligations</li>
                                    <li>For tax, audit, or regulatory compliance (typically up to 7 years)</li>
                                </ul>
                                <p style={{ marginBottom: '24px' }}>
                                    After account deletion, we will anonymize or securely delete your data within 30 days, except when retention is required by law.
                                </p>

                                <h3 style={{ color: '#0f172a', fontSize: '20px', fontWeight: '800', marginTop: '40px', marginBottom: '16px' }}>
                                    6. Your Rights
                                </h3>
                                <ul style={{ marginBottom: '24px' }}>
                                    <li>Access: Request a copy of the personal data we hold about you</li>
                                    <li>Correction: Request correction of inaccurate or incomplete data</li>
                                    <li>Deletion: Request deletion of your account and associated data</li>
                                    <li>Portability: Request your data in a structured, machine-readable format</li>
                                    <li>Withdrawal: Withdraw consent for marketing communications at any time</li>
                                    <li>Grievance Redressal: File a complaint with our Data Protection Officer</li>
                                </ul>
                                <p style={{ marginBottom: '24px' }}>
                                    To exercise these rights, email us at <a href="mailto:privacy@autobidder.in">privacy@autobidder.in</a>. We will respond within 30 days.
                                </p>

                                <h3 style={{ color: '#0f172a', fontSize: '20px', fontWeight: '800', marginTop: '40px', marginBottom: '16px' }}>
                                    7. Location Data
                                </h3>
                                <p style={{ marginBottom: '24px' }}>
                                    The App may request access to your device location to:
                                </p>
                                <ul style={{ marginBottom: '24px' }}>
                                    <li>Show nearby vehicles and seller locations</li>
                                    <li>Pre-fill your city during registration</li>
                                    <li>Suggest convenient meeting locations for inspections</li>
                                </ul>
                                <p style={{ marginBottom: '24px' }}>
                                    Location access is optional and can be disabled in your device settings. Core functionality will continue, but location-based features may be limited.
                                </p>

                                <h3 style={{ color: '#0f172a', fontSize: '20px', fontWeight: '800', marginTop: '40px', marginBottom: '16px' }}>
                                    8. Camera and Media Access
                                </h3>
                                <p style={{ marginBottom: '24px' }}>
                                    We request camera and media access to:
                                </p>
                                <ul style={{ marginBottom: '24px' }}>
                                    <li>Capture vehicle photos for listings</li>
                                    <li>Upload RC, insurance, and other documents</li>
                                    <li>Take selfies for KYC verification</li>
                                </ul>
                                <p style={{ marginBottom: '24px' }}>
                                    Images uploaded to AutoBidder are stored securely. Listing photos may be visible to other users, while KYC documents are encrypted and not publicly accessible.
                                </p>

                                <h3 style={{ color: '#0f172a', fontSize: '20px', fontWeight: '800', marginTop: '40px', marginBottom: '16px' }}>
                                    9. Push Notifications
                                </h3>
                                <p style={{ marginBottom: '24px' }}>
                                    With your permission, we may send push notifications for:
                                </p>
                                <ul style={{ marginBottom: '24px' }}>
                                    <li>Outbid alerts and auction updates</li>
                                    <li>Transaction confirmations</li>
                                    <li>New listings matching your preferences</li>
                                    <li>Important account and security alerts</li>
                                </ul>
                                <p style={{ marginBottom: '24px' }}>
                                    You can manage notification preferences in the App or through your device settings. Critical security alerts cannot be disabled.
                                </p>

                                <h3 style={{ color: '#0f172a', fontSize: '20px', fontWeight: '800', marginTop: '40px', marginBottom: '16px' }}>
                                    10. Cookies and Analytics
                                </h3>
                                <p style={{ marginBottom: '24px' }}>
                                    We use analytics tools to improve the App and understand user behavior, including crash reporting, feature usage, and performance monitoring.
                                </p>
                                <p style={{ marginBottom: '24px' }}>
                                    This data is aggregated and anonymized. We do not use tracking cookies for advertising within the App.
                                </p>

                                <h3 style={{ color: '#0f172a', fontSize: '20px', fontWeight: '800', marginTop: '40px', marginBottom: '16px' }}>
                                    11. Children's Privacy
                                </h3>
                                <p style={{ marginBottom: '24px' }}>
                                    AutoBidder is not intended for individuals under 18 years of age. We do not knowingly collect personal information from minors.
                                </p>
                                <p style={{ marginBottom: '24px' }}>
                                    If you believe we have collected information from a child under 18, please contact us at <a href="mailto:privacy@autobidder.in">privacy@autobidder.in</a>.
                                </p>

                                <h3 style={{ color: '#0f172a', fontSize: '20px', fontWeight: '800', marginTop: '40px', marginBottom: '16px' }}>
                                    12. Third-Party Links
                                </h3>
                                <p style={{ marginBottom: '24px' }}>
                                    The App may contain links to third-party services such as RTO portals or payment gateways. These third parties have their own privacy practices.
                                </p>
                                <p style={{ marginBottom: '24px' }}>
                                    AutoBidder is not responsible for the privacy practices or content of third-party sites.
                                </p>

                                <h3 style={{ color: '#0f172a', fontSize: '20px', fontWeight: '800', marginTop: '40px', marginBottom: '16px' }}>
                                    13. Changes to This Policy
                                </h3>
                                <p style={{ marginBottom: '24px' }}>
                                    We may update this Privacy Policy to reflect changes in our services or legal requirements. We will notify you about significant changes and update the "Last Updated" date.
                                </p>
                                <p style={{ marginBottom: '24px' }}>
                                    Continued use of the App after changes constitutes your acceptance of the updated policy.
                                </p>

                                <h3 style={{ color: '#0f172a', fontSize: '20px', fontWeight: '800', marginTop: '40px', marginBottom: '16px' }}>
                                    14. Grievance Officer
                                </h3>
                                <p style={{ marginBottom: '24px' }}>
                                    <strong>Name:</strong> Mr. Rajesh Kumar
                                </p>
                                <p style={{ marginBottom: '24px' }}>
                                    <strong>Designation:</strong> Data Protection &amp; Grievance Officer<br />
                                    Email: <a href="mailto:grievance@autobidder.in">grievance@autobidder.in</a><br />
                                    Phone: +91 98765 43210<br />
                                    Address: 123, Business Park, Sector 18, Gurugram, Haryana-122001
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

export default PrivacyPolicy;
