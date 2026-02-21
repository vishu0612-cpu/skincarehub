import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Search, ArrowRight, CheckCircle2 } from 'lucide-react';
import './Hero.css';

const Hero = ({ setActiveType }) => {
    const [quizStep, setQuizStep] = useState(0);
    const [quizAnswers, setQuizAnswers] = useState([]);

    const questions = [
        {
            q: "By midday, how does your skin feel?",
            options: [
                { label: "Very oily all over", value: "oily" },
                { label: "Tight and flaky", value: "dry" },
                { label: "Oily on T-zone only", value: "combination" },
                { label: "Reactive or stinging", value: "sensitive" },
                { label: "Fine lines appearing", value: "mature" },
            ],
        },
        {
            q: "What's your primary skin goal?",
            options: [
                { label: "Control shine & pores", value: "oily" },
                { label: "Deep hydration", value: "dry" },
                { label: "Balanced complexion", value: "combination" },
                { label: "Soothing & protection", value: "sensitive" },
                { label: "Renewal & firmness", value: "mature" },
            ],
        },
    ];

    const handleAnswer = (value) => {
        const newAnswers = [...quizAnswers, value];
        setQuizAnswers(newAnswers);

        if (quizStep < questions.length - 1) {
            setQuizStep(quizStep + 1);
        } else {
            const result = newAnswers[0];
            setActiveType(result);
            setTimeout(() => {
                document.getElementById('skin-detail')?.scrollIntoView({ behavior: 'smooth' });
            }, 300);
        }
    };

    const skinTypes = [
        { id: 'oily', label: 'OILY', color: '#8A9A8A' },
        { id: 'dry', label: 'DRY', color: '#A69185' },
        { id: 'combination', label: 'COMBO', color: '#8C7E6D' },
        { id: 'sensitive', label: 'SENSITIVE', color: '#C28E85' },
        { id: 'mature', label: 'MATURE', color: '#5C544E' },
    ];

    return (
        <section className="hero" id="hero">
            <div className="hero-background-overlay"></div>

            <div className="container hero-content">
                <motion.div
                    className="hero-text"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <motion.span
                        className="tag hero-tag"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        ✦ Editorial Skincare Guide
                    </motion.span>
                    <h1 className="hero-title">
                        The Science of <br />
                        <span className="gradient-text">Radiant Skin</span>
                    </h1>
                    <p className="hero-desc">
                        A sophisticated, research-backed framework for every complexion.
                        From molecular ingredients to daily rituals, discover the professional approach to your glow.
                    </p>
                    <div className="hero-actions">
                        <button className="btn-primary" onClick={() => document.getElementById('skin-detail')?.scrollIntoView({ behavior: 'smooth' })}>
                            View Your Ritual <ArrowRight size={16} />
                        </button>
                        <button className="btn-secondary" onClick={() => document.getElementById('quiz-section')?.scrollIntoView({ behavior: 'smooth' })}>
                            Consultation <Search size={16} />
                        </button>
                    </div>
                </motion.div>

                <div className="hero-visual">
                    <div className="hero-editorial-image">
                        <img
                            src="https://images.pexels.com/photos/4046316/pexels-photo-4046316.jpeg?auto=compress&cs=tinysrgb&w=1260"
                            alt="Professional Skincare"
                            className="hero-img-main"
                        />
                        <div className="hero-img-overlay"></div>
                    </div>
                    <div className="hero-type-grid">
                        {skinTypes.map((type, i) => (
                            <motion.button
                                key={type.id}
                                className="hero-type-card-minimal"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 + (i * 0.1), duration: 0.6 }}
                                onClick={() => {
                                    setActiveType(type.id);
                                    document.getElementById('skin-detail')?.scrollIntoView({ behavior: 'smooth' });
                                }}
                            >
                                <span className="type-dot" style={{ backgroundColor: type.color }}></span>
                                <span className="type-name">{type.label}</span>
                            </motion.button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Professional Quiz */}
            <div className="hero-quiz-premium" id="quiz-section">
                <div className="container">
                    <motion.div
                        className="quiz-card-glass"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="quiz-header">
                            <Sparkles size={18} className="quiz-icon" />
                            <h3 className="quiz-title">Skin Analysis</h3>
                            <p className="quiz-subtitle">Answer these questions to identify your specific needs.</p>
                        </div>

                        <AnimatePresence mode="wait">
                            {quizAnswers.length < questions.length ? (
                                <motion.div
                                    key={quizStep}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="quiz-body"
                                >
                                    <p className="quiz-q">{questions[quizStep].q}</p>
                                    <div className="quiz-options-refined">
                                        {questions[quizStep].options.map((opt) => (
                                            <button
                                                key={opt.value}
                                                className="quiz-option-minimal"
                                                onClick={() => handleAnswer(opt.value)}
                                            >
                                                {opt.label}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="quiz-progress-bar">
                                        <div
                                            className="progress-fill"
                                            style={{ width: `${((quizStep + 1) / questions.length) * 100}%` }}
                                        ></div>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="quiz-result-minimal"
                                >
                                    <CheckCircle2 size={40} className="success-icon" />
                                    <p>Analysis Complete.</p>
                                    <h3>Based on your profile, your skin is <strong>{quizAnswers[0].toUpperCase()}</strong>.</h3>
                                    <button className="btn-primary" style={{ marginTop: '24px' }} onClick={() => { setQuizStep(0); setQuizAnswers([]); }}>
                                        Restart Analysis
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
