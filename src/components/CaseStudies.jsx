import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './CaseStudies.css';

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        title: 'VoiceFlow AI',
        category: 'AI Voice Agent',
        description: 'An intelligent conversational AI platform handling 50K+ daily customer interactions with 97% resolution rate.',
        gradient: 'linear-gradient(135deg, #3b82f6, #6366f1)',
        accent: '#3b82f6',
    },
    {
        title: 'FinTrack Pro',
        category: 'Mobile App',
        description: 'A sophisticated personal finance app with real-time portfolio tracking, AI insights, and biometric security.',
        gradient: 'linear-gradient(135deg, #8b5cf6, #a855f7)',
        accent: '#8b5cf6',
    },
    {
        title: 'CloudMesh',
        category: 'Web Platform',
        description: 'Enterprise-grade cloud management dashboard serving 200+ organizations with real-time infrastructure monitoring.',
        gradient: 'linear-gradient(135deg, #10b981, #06b6d4)',
        accent: '#10b981',
    },
    {
        title: 'MediSync',
        category: 'Custom Software',
        description: 'HIPAA-compliant healthcare platform connecting 500+ practitioners with integrated telehealth and EHR systems.',
        gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
        accent: '#f59e0b',
    },
    {
        title: 'RetailAI Hub',
        category: 'AI Automation',
        description: 'Smart retail analytics engine processing 10M+ data points daily for inventory optimization and demand forecasting.',
        gradient: 'linear-gradient(135deg, #ec4899, #f43f5e)',
        accent: '#ec4899',
    },
    {
        title: 'SwiftPay',
        category: 'Mobile App',
        description: 'Next-generation mobile payment platform processing $2B+ annually with sub-second transaction times.',
        gradient: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
        accent: '#06b6d4',
    },
];

const CaseStudies = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Only Y animation, no opacity changes
            gsap.from('.case-card', {
                y: 40,
                duration: 0.7,
                stagger: 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.case-studies__grid',
                    start: 'top 90%',
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="section case-studies" id="work" ref={sectionRef}>
            <div className="container">
                <div className="case-studies__header">
                    <span className="section-label">Our Work</span>
                    <h2 className="section-title">
                        Projects that <span className="gradient-text">make impact</span>
                    </h2>
                    <p className="section-subtitle">
                        Explore our portfolio of industry-leading digital solutions delivered for visionary clients.
                    </p>
                </div>

                <div className="case-studies__grid">
                    {projects.map((project, index) => (
                        <div key={index} className="case-card">
                            <div
                                className="case-card__preview"
                                style={{ background: project.gradient }}
                            >
                                <div className="case-card__mockup" style={{ borderColor: `${project.accent}30` }}>
                                    <div className="case-card__mockup-dots">
                                        <span style={{ background: '#ff5f57' }} />
                                        <span style={{ background: '#ffbd2e' }} />
                                        <span style={{ background: '#28c840' }} />
                                    </div>
                                    <div className="case-card__mockup-content">
                                        <div className="case-card__mockup-bar" style={{ background: `${project.accent}40`, width: '60%' }} />
                                        <div className="case-card__mockup-bar" style={{ background: `${project.accent}30`, width: '80%' }} />
                                        <div className="case-card__mockup-bar" style={{ background: `${project.accent}20`, width: '40%' }} />
                                        <div className="case-card__mockup-block" style={{ background: `${project.accent}25` }} />
                                    </div>
                                </div>

                                <div className="case-card__overlay">
                                    <p className="case-card__overlay-desc">{project.description}</p>
                                    <span className="case-card__overlay-cta" style={{ color: project.accent }}>
                                        View Project &rarr;
                                    </span>
                                </div>
                            </div>

                            <div className="case-card__info">
                                <span className="case-card__category" style={{ color: project.accent }}>
                                    {project.category}
                                </span>
                                <h3 className="case-card__title">{project.title}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CaseStudies;
