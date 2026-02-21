import { motion } from 'framer-motion';
import { Droplets, Wind, Scale, Flower, Wand2, ArrowRight } from 'lucide-react';
import './SkinTypeSelector.css';

const SkinTypeSelector = ({ activeType, setActiveType }) => {
    const types = [
        { id: 'oily', name: 'Oily Skin', icon: <Droplets size={20} />, tagline: 'Balance & Control', image: 'https://images.pexels.com/photos/3762882/pexels-photo-3762882.jpeg?auto=compress&cs=tinysrgb&w=800' },
        { id: 'dry', name: 'Dry Skin', icon: <Wind size={20} />, tagline: 'Nourish & Restore', image: 'https://images.pexels.com/photos/3762871/pexels-photo-3762871.jpeg?auto=compress&cs=tinysrgb&w=800' },
        { id: 'combination', name: 'Combo Skin', icon: <Scale size={20} />, tagline: 'Balance & Tone', image: 'https://images.pexels.com/photos/8467471/pexels-photo-8467471.jpeg?auto=compress&cs=tinysrgb&w=800' },
        { id: 'sensitive', name: 'Sensitive Skin', icon: <Flower size={20} />, tagline: 'Calm & Soothe', image: 'https://images.pexels.com/photos/6663364/pexels-photo-6663364.jpeg?auto=compress&cs=tinysrgb&w=800' },
        { id: 'mature', name: 'Mature Skin', icon: <Wand2 size={20} />, tagline: 'Renew & Radiate', image: 'https://images.pexels.com/photos/5069432/pexels-photo-5069432.jpeg?auto=compress&cs=tinysrgb&w=800' },
    ];

    return (
        <section className="skin-selector" id="skin-types-section">
            <div className="container">
                <div className="section-header-editorial">
                    <span className="tag-line">Classification</span>
                    <h2 className="title-editorial">Select Your Skin Profile</h2>
                    <p className="subtitle-editorial">Identify your clinical profile to unlock a bespoke skincare framework.</p>
                </div>

                <div className="selector-grid-premium">
                    {types.map((type, i) => (
                        <motion.div
                            key={type.id}
                            className={`skin-card-premium ${activeType === type.id ? 'active' : ''}`}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -8 }}
                            onClick={() => {
                                setActiveType(type.id);
                                document.getElementById('skin-detail')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                        >
                            <div className="card-image-wrapper">
                                <img src={type.image} alt={type.name} className="card-bg-img" />
                                <div className="card-overlay"></div>
                            </div>

                            <div className="card-content-editorial">
                                <div className="card-icon-minimal">{type.icon}</div>
                                <div className="card-text-group">
                                    <h3>{type.name}</h3>
                                    <p>{type.tagline}</p>
                                </div>
                                <ArrowRight className="card-arrow" size={16} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SkinTypeSelector;
