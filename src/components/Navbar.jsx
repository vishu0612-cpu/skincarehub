import { useState, useEffect } from 'react';
import { Sparkles, Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ activeType, setActiveType }) => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 30);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { id: 'oily', label: 'Oily' },
        { id: 'dry', label: 'Dry' },
        { id: 'combination', label: 'Combo' },
        { id: 'sensitive', label: 'Sensitive' },
        { id: 'mature', label: 'Mature' },
    ];

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="navbar-inner container">
                <a href="#hero" className="navbar-logo">
                    <Sparkles size={20} />
                    <span className="logo-text">GlowGuide</span>
                </a>

                <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
                    {navLinks.map(link => (
                        <button
                            key={link.id}
                            className={`nav-link ${activeType === link.id ? 'active' : ''}`}
                            onClick={() => {
                                setActiveType(link.id);
                                document.getElementById('skin-detail')?.scrollIntoView({ behavior: 'smooth' });
                                setMenuOpen(false);
                            }}
                        >
                            {link.label}
                        </button>
                    ))}
                </div>

                <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
                    {menuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
