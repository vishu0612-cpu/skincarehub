import { Instagram, Youtube, Twitter, Heart, Sparkles } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <div className="footer-logo-premium">
                            <Sparkles size={20} />
                            <span>GlowGuide</span>
                        </div>
                        <p className="footer-tagline">
                            The science of skin, refined. A sophisticated framework for clinical results and daily rituals.
                        </p>
                        <div className="footer-socials">
                            <a href="#" className="social-link" aria-label="Instagram"><Instagram size={18} /></a>
                            <a href="#" className="social-link" aria-label="YouTube"><Youtube size={18} /></a>
                            <a href="#" className="social-link" aria-label="Twitter"><Twitter size={18} /></a>
                        </div>
                    </div>

                    <div className="footer-links-group">
                        <h4 className="footer-heading">Classifications</h4>
                        <ul>
                            <li><a href="#hero">Oily</a></li>
                            <li><a href="#hero">Dry</a></li>
                            <li><a href="#hero">Combination</a></li>
                            <li><a href="#hero">Sensitive</a></li>
                            <li><a href="#hero">Mature</a></li>
                        </ul>
                    </div>

                    <div className="footer-links-group">
                        <h4 className="footer-heading">Shop Essentials</h4>
                        <ul>
                            <li><a href="https://www.amazon.in/s?k=skincare&tag=glowguidehub-21" target="_blank" rel="noopener" className="shop-link amazon">Shop on Amazon</a></li>
                            <li><a href="https://fktr.in/D7Vy74A" target="_blank" rel="noopener" className="shop-link flipkart">Shop on Flipkart</a></li>
                            <li><a href="https://www.nykaa.com/skin-care/c/3" target="_blank" rel="noopener" className="shop-link nykaa">Shop on Nykaa</a></li>
                        </ul>
                    </div>

                    <div className="footer-links-group">
                        <h4 className="footer-heading">Education</h4>
                        <ul>
                            <li><a href="#skin-detail">DIY Protocols</a></li>
                            <li><a href="#skin-detail">Ingredient Analysis</a></li>
                            <li><a href="#skin-detail">Seasonal Climate</a></li>
                            <li><a href="#skin-detail">Common Pitfalls</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom-premium">
                    <div className="footer-legal">
                        <p>© 2026 GlowGuide Editorial. All Rights Reserved.</p>
                        <p className="footer-disclaimer-minimal">
                            Affiliate Disclosure: We may earn a commission on curated selections at no additional cost to you.
                        </p>
                    </div>
                    <div className="footer-signature">
                        <span>Curated with</span>
                        <Heart size={12} className="heart-icon" />
                        <span>for radiant skin</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
