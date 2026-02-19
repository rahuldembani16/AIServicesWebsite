import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Services.css';

gsap.registerPlugin(ScrollTrigger);

const services = [
    {
        title: 'AI Voice Agents & Automation',
        description: 'Intelligent voice bots and automation systems that handle customer interactions 24/7 with human-like precision and empathy.',
        tags: ['NLP', 'Voice AI', 'Automation', 'Chatbots'],
        accent: 'blue',
        gradient: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
        emoji: '\u{1F916}',
        features: ['24/7 availability', '97% accuracy', '25+ languages'],
    },
    {
        title: 'Mobile App Development',
        description: 'High-performance iOS and Android applications with pixel-perfect UI, seamless animations, and blazing-fast load times.',
        tags: ['iOS', 'Android', 'React Native', 'Flutter'],
        accent: 'purple',
        gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
        emoji: '\u{1F4F1}',
        features: ['Cross-platform', '4.8\u2605 rating', '50M+ users'],
    },
    {
        title: 'Web App Development',
        description: 'Scalable, secure, and lightning-fast web platforms built with modern frameworks and deployed on cutting-edge infrastructure.',
        tags: ['React', 'Next.js', 'Node.js', 'Cloud'],
        accent: 'emerald',
        gradient: 'linear-gradient(135deg, #10b981, #06b6d4)',
        emoji: '\u{1F310}',
        features: ['99.99% uptime', 'Sub-200ms loads', 'SEO optimized'],
    },
    {
        title: 'Custom Software Solutions',
        description: 'Tailored enterprise-grade architecture designed to solve your most complex challenges with precision engineering.',
        tags: ['Enterprise', 'Architecture', 'API', 'Integration'],
        accent: 'orange',
        gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
        emoji: '\u2699\uFE0F',
        features: ['SOC 2 compliant', 'Scalable infra', 'Legacy migration'],
    },
    {
        title: 'AI & Machine Learning',
        description: 'Custom AI/ML models trained on your data to automate processes, predict outcomes, and unlock hidden insights at scale.',
        tags: ['ML Models', 'NLP', 'Computer Vision', 'MLOps'],
        accent: 'blue',
        gradient: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
        emoji: '\u{1F9E0}',
        features: ['95% model accuracy', 'Real-time inference', 'Auto-scaling'],
    },
    {
        title: 'Tech Consulting & Strategy',
        description: 'Strategic technology consulting to help you make the right decisions \u2014 from architecture reviews to digital transformation roadmaps.',
        tags: ['Strategy', 'Architecture', 'Cloud', 'Security'],
        accent: 'purple',
        gradient: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
        emoji: '\u{1F4CA}',
        features: ['200+ companies advised', 'CTO-level guidance', '40+ industries'],
    },
];

const Services = () => {
    const sectionRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Only animate Y position, NOT opacity - so content is always visible
            gsap.from('.service-card', {
                y: 40,
                duration: 0.8,
                stagger: 0.1,
                ease: 'power3.out',
                scrollTrigger: { trigger: '.services__grid', start: 'top 90%' },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    // 3D tilt on individual cards
    useEffect(() => {
        const cards = cardsRef.current;

        cards.forEach((card) => {
            if (!card) return;

            const handleMove = (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -6;
                const rotateY = ((x - centerX) / centerX) * 6;

                gsap.to(card, {
                    rotateX, rotateY,
                    transformPerspective: 800,
                    duration: 0.3,
                    ease: 'power2.out',
                });
            };

            const handleLeave = () => {
                gsap.to(card, {
                    rotateX: 0, rotateY: 0,
                    duration: 0.5,
                    ease: 'elastic.out(1, 0.5)',
                });
            };

            card.addEventListener('mousemove', handleMove);
            card.addEventListener('mouseleave', handleLeave);
        });
    }, []);

    return (
        <section className="section services" id="services" ref={sectionRef}>
            <div className="container">
                <div className="services__header">
                    <span className="section-label">What We Do</span>
                    <h2 className="section-title">
                        Solutions that <span className="gradient-text">power growth</span>
                    </h2>
                    <p className="section-subtitle">
                        We blend creativity with cutting-edge technology to deliver solutions that are beautiful, performant, and built to scale.
                    </p>
                </div>

                <div className="services__grid">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="service-card"
                            ref={(el) => (cardsRef.current[index] = el)}
                            data-accent={service.accent}
                        >
                            {/* Visual illustration area */}
                            <div className="service-card__visual" style={{ background: service.gradient }}>
                                <span className="service-card__emoji">{service.emoji}</span>
                                <div className="service-card__visual-pattern">
                                    <div className="service-card__circle service-card__circle--1" />
                                    <div className="service-card__circle service-card__circle--2" />
                                    <div className="service-card__circle service-card__circle--3" />
                                </div>
                            </div>

                            {/* Content */}
                            <div className="service-card__content">
                                <h3 className="service-card__title">{service.title}</h3>
                                <p className="service-card__desc">{service.description}</p>

                                {/* Feature highlights */}
                                <div className="service-card__features">
                                    {service.features.map((f, i) => (
                                        <span key={i} className="service-card__feature">
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
                                            {f}
                                        </span>
                                    ))}
                                </div>

                                <div className="service-card__tags">
                                    {service.tags.map((tag) => (
                                        <span key={tag} className="service-card__tag">{tag}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="service-card__arrow">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M7 17L17 7M17 7H7M17 7v10" />
                                </svg>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
