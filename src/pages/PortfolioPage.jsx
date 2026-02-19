import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './PortfolioPage.css';

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        title: 'VoiceFlow AI',
        category: 'AI Voice Agent',
        description: 'An intelligent conversational AI platform handling 50K+ daily customer interactions with 97% resolution rate. Integrated with Salesforce, Zendesk, and custom CRM systems.',
        tech: ['Python', 'TensorFlow', 'AWS Lambda', 'Twilio'],
        results: ['40% cost reduction', '97% resolution rate', '50K daily calls'],
        gradient: 'linear-gradient(135deg, #1e40af, #7c3aed)',
        accent: '#3b82f6',
    },
    {
        title: 'FinTrack Pro',
        category: 'Mobile App',
        description: 'A sophisticated personal finance app with real-time portfolio tracking, AI-powered insights, and biometric security. Available on iOS and Android.',
        tech: ['React Native', 'Node.js', 'PostgreSQL', 'Plaid API'],
        results: ['2M+ downloads', '4.9★ rating', '8min avg session'],
        gradient: 'linear-gradient(135deg, #7c3aed, #db2777)',
        accent: '#8b5cf6',
    },
    {
        title: 'CloudMesh',
        category: 'Web Platform',
        description: 'Enterprise cloud management dashboard serving 200+ organizations with real-time infrastructure monitoring, cost optimization, and auto-scaling.',
        tech: ['React', 'Go', 'Kubernetes', 'Prometheus'],
        results: ['200+ orgs', '99.99% uptime', '30% cost savings'],
        gradient: 'linear-gradient(135deg, #059669, #0891b2)',
        accent: '#10b981',
    },
    {
        title: 'MediSync',
        category: 'Custom Software',
        description: 'HIPAA-compliant healthcare platform connecting 500+ practitioners with integrated telehealth, EHR, and automated billing systems.',
        tech: ['Next.js', 'Python', 'FHIR API', 'AWS'],
        results: ['500+ practitioners', 'HIPAA compliant', '60% less admin'],
        gradient: 'linear-gradient(135deg, #d97706, #dc2626)',
        accent: '#f59e0b',
    },
    {
        title: 'RetailAI Hub',
        category: 'AI & Machine Learning',
        description: 'Smart retail analytics engine processing 10M+ data points daily for inventory optimization, demand forecasting, and customer behavior analysis.',
        tech: ['Python', 'PyTorch', 'Apache Kafka', 'Snowflake'],
        results: ['10M+ data points/day', '25% less waste', '$8M saved annually'],
        gradient: 'linear-gradient(135deg, #db2777, #7c3aed)',
        accent: '#ec4899',
    },
    {
        title: 'SwiftPay',
        category: 'Mobile App',
        description: 'Next-generation mobile payment platform processing $2B+ annually with sub-second transaction times and biometric authentication.',
        tech: ['Swift', 'Kotlin', 'Stripe', 'Redis'],
        results: ['$2B+ processed', '<0.5s transactions', '5M+ users'],
        gradient: 'linear-gradient(135deg, #0891b2, #3b82f6)',
        accent: '#06b6d4',
    },
    {
        title: 'LogiRoute',
        category: 'Custom Software',
        description: 'AI-powered logistics optimization platform reducing delivery times by 30% through real-time route optimization and fleet management.',
        tech: ['React', 'Python', 'Google Maps API', 'MongoDB'],
        results: ['30% faster delivery', '500+ fleets', '15% fuel savings'],
        gradient: 'linear-gradient(135deg, #059669, #d97706)',
        accent: '#10b981',
    },
    {
        title: 'EduSphere',
        category: 'Web Platform',
        description: 'Adaptive learning platform serving 1M+ students with personalized curricula, live video classes, and AI-powered tutoring.',
        tech: ['Next.js', 'Node.js', 'WebRTC', 'OpenAI'],
        results: ['1M+ students', '35% grade improvement', '200+ institutions'],
        gradient: 'linear-gradient(135deg, #7c3aed, #0891b2)',
        accent: '#8b5cf6',
    },
    {
        title: 'SecureVault',
        category: 'Custom Software',
        description: 'Enterprise-grade document management and digital signing platform with end-to-end encryption and compliance automation.',
        tech: ['React', 'Go', 'PostgreSQL', 'AWS KMS'],
        results: ['SOC 2 certified', '10M+ documents', '99.999% uptime'],
        gradient: 'linear-gradient(135deg, #1e40af, #059669)',
        accent: '#3b82f6',
    },
];

const categories = ['All', 'AI Voice Agent', 'Mobile App', 'Web Platform', 'Custom Software', 'AI & Machine Learning'];

const PortfolioPage = () => {
    const pageRef = useRef(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.portfolio-hero__title', { y: 60, opacity: 0, duration: 0.9, ease: 'power3.out' });
            gsap.from('.portfolio-hero__subtitle', { y: 30, opacity: 0, duration: 0.7, delay: 0.2, ease: 'power3.out' });
            gsap.from('.portfolio-card', {
                y: 60, opacity: 0, stagger: 0.08, duration: 0.7, ease: 'power3.out',
                scrollTrigger: { trigger: '.portfolio-grid', start: 'top 80%' },
            });
        }, pageRef);
        return () => ctx.revert();
    }, []);

    return (
        <div className="portfolio-page" ref={pageRef}>
            <section className="portfolio-hero">
                <div className="container">
                    <h1 className="portfolio-hero__title">Our <span className="gradient-text">Portfolio</span></h1>
                    <p className="portfolio-hero__subtitle">
                        Explore 200+ projects delivered across AI, mobile, web, and enterprise software. Here are some of our favorites.
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="portfolio-grid">
                        {projects.map((p, i) => (
                            <div key={i} className="portfolio-card">
                                <div className="portfolio-card__header" style={{ background: p.gradient }}>
                                    <span className="portfolio-card__cat">{p.category}</span>
                                    <h3 className="portfolio-card__title">{p.title}</h3>
                                </div>
                                <div className="portfolio-card__body">
                                    <p className="portfolio-card__desc">{p.description}</p>
                                    <div className="portfolio-card__tech">
                                        {p.tech.map((t, j) => (
                                            <span key={j} className="portfolio-card__tech-tag">{t}</span>
                                        ))}
                                    </div>
                                    <div className="portfolio-card__results">
                                        <span className="portfolio-card__results-label">Key Results</span>
                                        <div className="portfolio-card__results-list">
                                            {p.results.map((r, j) => (
                                                <span key={j} className="portfolio-card__result" style={{ color: p.accent }}>{r}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section" style={{ textAlign: 'center' }}>
                <div className="container">
                    <h2 className="section-title" style={{ maxWidth: '600px', margin: '0 auto var(--spacing-lg)' }}>
                        Want to see your project here?
                    </h2>
                    <Link to="/contact" className="btn btn-primary btn--lg">Start a Project</Link>
                </div>
            </section>
        </div>
    );
};

export default PortfolioPage;
