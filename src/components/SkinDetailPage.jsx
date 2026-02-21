import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Clock,
    CheckCircle2,
    AlertCircle,
    ShoppingBag,
    CloudSun,
    Sprout,
    Beaker,
    ShieldCheck,
    ArrowRight,
    Sparkles
} from 'lucide-react';
import './SkinDetailPage.css';

const SkinDetailPage = ({ data }) => {
    const [activeTab, setActiveTab] = useState('routine');
    const [routineTab, setRoutineTab] = useState('morning');

    const imageMap = {
        oily: 'https://images.pexels.com/photos/3762882/pexels-photo-3762882.jpeg?auto=compress&cs=tinysrgb&w=1260',
        dry: 'https://images.pexels.com/photos/3762871/pexels-photo-3762871.jpeg?auto=compress&cs=tinysrgb&w=1260',
        combination: 'https://images.pexels.com/photos/8467471/pexels-photo-8467471.jpeg?auto=compress&cs=tinysrgb&w=1260',
        sensitive: 'https://images.pexels.com/photos/6663364/pexels-photo-6663364.jpeg?auto=compress&cs=tinysrgb&w=1260',
        mature: 'https://images.pexels.com/photos/5069432/pexels-photo-5069432.jpeg?auto=compress&cs=tinysrgb&w=1260'
    };

    const tabs = [
        { id: 'routine', label: 'Ritual', icon: <Clock size={16} /> },
        { id: 'ingredients', label: 'Formulas', icon: <Beaker size={16} /> },
        { id: 'mistakes', label: 'Avoid', icon: <AlertCircle size={16} /> },
        { id: 'budget', label: 'Selects', icon: <ShoppingBag size={16} /> },
        { id: 'seasonal', label: 'Climate', icon: <CloudSun size={16} /> },
        { id: 'diy', label: 'Home', icon: <Sprout size={16} /> },
    ];

    return (
        <section className="skin-detail" id="skin-detail">
            <div className="container">
                {/* Refined Header */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="detail-header-premium"
                >
                    <div className="header-meta">
                        <span className="tag-outline">Profile Analysis</span> {/* Changed text */}
                        <h2 className="detail-name-large">{data.name}</h2>
                        {/* Removed divider */}
                        <div className="id-signs-minimal">
                            <h4 className="id-title">Core Indicators</h4> {/* Changed title */}
                            <div className="signs-list-professional">
                                {data.identification.signs.map((sign, i) => (
                                    <div key={i} className="id-item">
                                        <Sparkles size={14} className="id-icon" /> {/* Changed icon */}
                                        <span>{sign}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Added header-visual-editorial section */}
                    <div className="header-visual-editorial">
                        <div className="header-img-wrapper">
                            <img src={imageMap[data.id]} alt={data.name} className="header-img" />
                            <div className="image-caption">{data.tagline}</div>
                        </div>
                    </div>
                </motion.div>

                {/* Professional Navigation */}
                <div className="detail-tabs-container">
                    <div className="detail-tabs-professional">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                className={`professional-tab ${activeTab === tab.id ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab.id)}
                            >
                                {tab.icon}
                                <span>{tab.label}</span>
                                {activeTab === tab.id && (
                                    <motion.div layoutId="tab-underline" className="tab-indicator" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content Modules */}
                <div className="tab-modules">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.4 }}
                        >
                            {activeTab === 'routine' && (
                                <div className="module-routine">
                                    <div className="routine-nav">
                                        <button className={`nav-btn ${routineTab === 'morning' ? 'active' : ''}`} onClick={() => setRoutineTab('morning')}>
                                            Antemeridian
                                        </button>
                                        <button className={`nav-btn ${routineTab === 'night' ? 'active' : ''}`} onClick={() => setRoutineTab('night')}>
                                            Postmeridian
                                        </button>
                                    </div>

                                    <div className="ritual-steps">
                                        {data.routine[routineTab].map((step, i) => (
                                            <motion.div
                                                key={step.step}
                                                className="ritual-card"
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.1 }}
                                            >
                                                <span className="ritual-num">{step.step}</span>
                                                <div className="ritual-info">
                                                    <div className="ritual-top">
                                                        <h4>{step.name}</h4>
                                                        <span className="ritual-time">{step.duration}</span>
                                                    </div>
                                                    <p>{step.desc}</p>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>

                                    <div className="curated-products">
                                        <div className="curated-header">
                                            <h3 className="curated-title">Shop Recommended Essentials</h3>
                                            <div className="curated-cta-group">
                                                <a href={data.cta.amazon} target="_blank" rel="noopener noreferrer" className="btn-buy amazon">
                                                    <ShoppingBag size={14} /> Amazon
                                                </a>
                                                <a href={data.cta.flipkart} target="_blank" rel="noopener noreferrer" className="btn-buy flipkart">
                                                    <ShoppingBag size={14} /> Flipkart
                                                </a>
                                                <a href={data.cta.nykaa} target="_blank" rel="noopener noreferrer" className="btn-buy nykaa">
                                                    <ShoppingBag size={14} /> Nykaa
                                                </a>
                                            </div>
                                        </div>
                                        <div className="curated-grid">
                                            {Object.entries(data.products).map(([key, value]) => (
                                                <div key={key} className="curated-item">
                                                    <span className="curated-label">{key}</span>
                                                    <span className="curated-rec">{value}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'ingredients' && (
                                <div className="module-ingredients">
                                    <div className="formulas-grid">
                                        {data.ingredients.map((ing, i) => (
                                            <motion.div
                                                key={i}
                                                className="formula-card"
                                                initial={{ opacity: 0, scale: 0.95 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ delay: i * 0.1 }}
                                            >
                                                <h4 className="formula-name">{ing.name}</h4>
                                                <p className="formula-purpose">{ing.why}</p>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'mistakes' && (
                                <div className="module-avoid">
                                    <div className="avoid-list">
                                        {data.mistakes.map((mistake, i) => (
                                            <div key={i} className="avoid-item">
                                                <AlertCircle size={18} className="avoid-icon" />
                                                <p>{mistake}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'budget' && (
                                <div className="module-selects">
                                    <div className="selects-comparison">
                                        <div className="select-path affordable">
                                            <span className="path-tag">Accessible</span>
                                            <h4>{data.affordable.title}</h4>
                                            <div className="path-items">
                                                {data.affordable.items.map((item, i) => (
                                                    <div key={i} className="path-item">
                                                        <CheckCircle2 size={14} />
                                                        <span>{item}</span>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="path-actions">
                                                <a href={data.cta.flipkart} target="_blank" rel="noopener noreferrer" className="btn-secondary full-width">
                                                    Source Flipkart <ArrowRight size={14} />
                                                </a>
                                                <a href={data.cta.nykaa} target="_blank" rel="noopener noreferrer" className="btn-secondary full-width">
                                                    Source Nykaa <ArrowRight size={14} />
                                                </a>
                                            </div>
                                        </div>

                                        <div className="select-path luxury">
                                            <span className="path-tag">Premium</span>
                                            <h4>{data.luxury.title}</h4>
                                            <div className="path-items">
                                                {data.luxury.items.map((item, i) => (
                                                    <div key={i} className="path-item">
                                                        <Sparkles size={14} />
                                                        <span>{item}</span>
                                                    </div>
                                                ))}
                                            </div>
                                            <a href={data.cta.amazon} target="_blank" rel="noopener noreferrer" className="btn-primary full-width">
                                                Source Amazon <ArrowRight size={14} />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'seasonal' && (
                                <div className="module-climate">
                                    <div className="climate-grid">
                                        <div className="climate-card">
                                            <CloudSun size={32} className="climate-icon" />
                                            <h4>High Latitude / Summer</h4>
                                            <p>{data.seasonal.summer}</p>
                                        </div>
                                        <div className="climate-card">
                                            <Sprout size={32} className="climate-icon" />
                                            <h4>Low Latitude / Winter</h4>
                                            <p>{data.seasonal.winter}</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'diy' && (
                                <div className="module-home">
                                    <div className="home-ritual-grid">
                                        {data.diy.map((tip, i) => (
                                            <div key={i} className="home-card">
                                                <h4>{tip.title}</h4>
                                                <p>{tip.desc}</p>
                                                <div className="home-benefit">
                                                    <CheckCircle2 size={12} />
                                                    <span>{tip.benefit}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};

export default SkinDetailPage;
