import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const TermsConditions = () => {
    return (
        <div className="terms-page">
            <Header />
            <main style={{ paddingTop: '100px' }}>
                <section className="section-padding">
                    <div className="container" style={{ maxWidth: '840px' }}>
                        <h1 className="section-title">
                            Terms & <span className="highlight">Conditions</span>
                        </h1>
                        <div style={{ marginTop: '40px', lineHeight: '1.8', color: '#475569' }}>
                            <p style={{ marginBottom: '24px' }}>
                                <strong>Last Updated:</strong> July 21, 2026
                            </p>

                            <h3 style={{ marginTop: '20px' }}>1. Overview</h3>
                            <p>
                                These Terms and Conditions govern your use of the AutoBidder platform, including the website, mobile app, and related services ("App"). By accessing or using the App, you accept and agree to these Terms. If you do not agree, do not use the App.
                            </p>
                            <p>
                                AutoBidder Technologies Pvt. Ltd. ("AutoBidder", "we", "us", or "our") may update these Terms periodically. We will notify you of material changes and post the updated date here.
                            </p>

                            <h3 style={{ marginTop: '30px' }}>2. Eligibility</h3>
                            <p>To use the App, you must:</p>
                            <ul>
                                <li>Be at least 18 years old</li>
                                <li>Be a citizen or legal resident of India</li>
                                <li>Provide valid government-issued ID and contact details</li>
                                <li>Have a working mobile number for OTP verification</li>
                                <li>Not be prohibited from using our services under applicable law</li>
                            </ul>
                            <p>
                                You represent and warrant that you meet all eligibility requirements and that the information you provide is accurate and complete.
                            </p>

                            <h3 style={{ marginTop: '30px' }}>3. Account Security</h3>
                            <p>
                                You are responsible for all activity on your account. Keep your password and OTPs secure, and notify us immediately if you suspect unauthorized access.
                            </p>
                            <ul>
                                <li>Provide accurate registration information</li>
                                <li>Keep your profile details up to date</li>
                                <li>Do not share your account with others</li>
                                <li>Report suspicious activity immediately</li>
                            </ul>
                            <p>
                                We may suspend or terminate accounts that violate these Terms or engage in fraudulent behavior.
                            </p>

                            <h3 style={{ marginTop: '30px' }}>4. Buyer and Seller Responsibilities</h3>
                            <p>
                                AutoBidder connects buyers and sellers of used vehicles. Each party is responsible for their own listings, bids, and transactions.
                            </p>
                            <p>
                                <strong>Sellers must:</strong>
                            </p>
                            <ul>
                                <li>Be the legal owner of the vehicle or have authority to sell it</li>
                                <li>Provide truthful vehicle details, including condition and ownership documents</li>
                                <li>Ensure all RC, NOC, and insurance documents are current and transferable</li>
                            </ul>
                            <p>
                                <strong>Buyers must:</strong>
                            </p>
                            <ul>
                                <li>Review vehicle details before placing a bid</li>
                                <li>Acknowledge that vehicles are sold "as inspected" unless otherwise stated</li>
                                <li>Complete payment and transfer within the timelines specified in the auction or sale terms</li>
                            </ul>

                            <h3 style={{ marginTop: '30px' }}>5. Auction Terms</h3>
                            <ul>
                                <li>All bids are final and binding once submitted</li>
                                <li>The highest bid at auction close wins, unless otherwise stated</li>
                                <li>AutoBidder may cancel auctions for fraud, technical issues, or policy violations</li>
                                <li>Sellers may set a reserve price; if it is not met, there is no obligation to sell</li>
                                <li>Winning bidders must complete payment within the specified timeframe</li>
                                <li>Failure to pay may result in account suspension and deposit forfeiture</li>
                            </ul>

                            <h3 style={{ marginTop: '30px' }}>6. Fees, Payments, and Refunds</h3>
                            <p>
                                AutoBidder charges fees as set out in your listing plan or the auction details, which may include:
                            </p>
                            <ul>
                                <li>Listing fees for sellers</li>
                                <li>Buyer's premium as a percentage of the final bid price</li>
                                <li>Service fees for inspection, documentation, and transfer support</li>
                            </ul>
                            <p>
                                Payments are processed through authorized payment partners. AutoBidder is not liable for bank charges, currency fluctuations, or gateway failures.
                            </p>
                            <p>
                                Refunds are subject to our Refund Policy and may require verification and deductions as permitted by law.
                            </p>

                            <h3 style={{ marginTop: '30px' }}>7. KYC and Compliance</h3>
                            <p>
                                To participate in auctions and listings, users must complete KYC verification.
                            </p>
                            <ul>
                                <li>Government-issued photo ID (Aadhaar, PAN, Driving Licence, Passport)</li>
                                <li>Proof of address</li>
                                <li>Selfie or biometric verification as required</li>
                            </ul>
                            <p>
                                We store KYC data securely and share it only when required by law or regulation.
                            </p>

                            <h3 style={{ marginTop: '30px' }}>8. Vehicle Inspections</h3>
                            <ul>
                                <li>Inspection reports are advisory and not a guarantee of condition</li>
                                <li>Buyers should perform their own due diligence before bidding</li>
                                <li>AutoBidder is not responsible for hidden defects not detected during inspection</li>
                                <li>Our liability for inspection errors is limited to inspection fees paid, where allowed by law</li>
                            </ul>

                            <h3 style={{ marginTop: '30px' }}>9. Prohibited Conduct</h3>
                            <p>You must not:</p>
                            <ul>
                                <li>Post false or misleading listings</li>
                                <li>Manipulate auctions or engage in shill bidding</li>
                                <li>Use the App for illegal activities</li>
                                <li>Reverse-engineer, scrape, or copy the App</li>
                                <li>Abuse or harass other users or AutoBidder staff</li>
                                <li>Sell stolen, encumbered, or illegal vehicles</li>
                                <li>Create multiple accounts to evade restrictions</li>
                            </ul>
                            <p>
                                Violations may result in termination of your access and legal action.
                            </p>

                            <h3 style={{ marginTop: '30px' }}>10. Intellectual Property</h3>
                            <p>
                                All content on the App, including branding, design, text, graphics, and software, is owned by AutoBidder or its licensors and protected by intellectual property laws.
                            </p>
                            <p>
                                You may not reproduce, distribute, or create derivative works without our written consent.
                            </p>

                            <h3 style={{ marginTop: '30px' }}>11. Limitation of Liability</h3>
                            <p>
                                To the fullest extent permitted by law, AutoBidder is not liable for indirect, incidental, consequential, or punitive damages arising from your use of the App.
                            </p>
                            <ul>
                                <li>Loss of profits, data, or business opportunities</li>
                                <li>Disputes between buyers and sellers</li>
                                <li>Technical issues, outages, or transactional errors</li>
                            </ul>
                            <p>
                                Our total liability is limited to the fees you paid to AutoBidder in the six months before the claim.
                            </p>

                            <h3 style={{ marginTop: '30px' }}>12. Termination</h3>
                            <p>
                                We may suspend or terminate your account if you violate these Terms, engage in prohibited conduct, or pose a risk to the platform.
                            </p>
                            <p>
                                Termination does not affect provisions that are intended to survive, such as confidentiality and limitation of liability.
                            </p>

                            <h3 style={{ marginTop: '30px' }}>13. Governing Law</h3>
                            <p>
                                These Terms are governed by the laws of India. Disputes will be subject to the exclusive jurisdiction of the courts of New Delhi.
                            </p>
                            <p>
                                Before initiating legal action, both parties agree to pursue good-faith negotiation for 30 days.
                            </p>

                            <h3 style={{ marginTop: '30px' }}>14. Changes to These Terms</h3>
                            <p>
                                We may update these Terms to reflect changes in our services or legal obligations. We will notify you of significant changes and revise the "Last Updated" date.
                            </p>
                            <p>
                                Continued use of the App after changes indicates your acceptance.
                            </p>

                            <h3 style={{ marginTop: '30px' }}>15. Contact</h3>
                            <p>If you have questions about these Terms, please contact us:</p>
                            <p>
                                <strong>AutoBidder Technologies Pvt. Ltd.</strong><br />
                                Email: <a href="mailto:legal@autobidder.in">legal@autobidder.in</a><br />
                                Phone: +91 98765 43210<br />
                                Address: 123, Business Park, Sector 18, Gurugram, Haryana-122001
                            </p>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default TermsConditions;
