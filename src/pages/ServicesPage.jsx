import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ServicesPage.css';

gsap.registerPlugin(ScrollTrigger);

const services = [
    {
        id: 'ai-voice',
        title: 'AI Voice Agents & Automation',
        tagline: 'Intelligent conversations, 24/7 availability',
        description: 'Our AI voice agents handle customer interactions with human-like precision, empathy, and understanding. From inbound support to outbound sales calls, our agents work tirelessly around the clock.',
        features: [
            'Natural language understanding with 97% accuracy',
            'Multi-language support (25+ languages)',
            'Seamless handoff to human agents when needed',
            'Real-time sentiment analysis and adaptive responses',
            'Custom voice and personality training',
            'Integration with CRM, helpdesk, and telephony systems',
        ],
        metrics: [
            { value: '40%', label: 'Reduction in support costs' },
            { value: '97%', label: 'Resolution rate' },
            { value: '24/7', label: 'Availability' },
            { value: '<2s', label: 'Response time' },
        ],
        gradient: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
        accent: '#3b82f6',
    },
    {
        id: 'mobile',
        title: 'Mobile App Development',
        tagline: 'Native performance, cross-platform reach',
        description: 'We build high-performance iOS and Android applications with pixel-perfect UI, seamless animations, and blazing-fast load times. From consumer apps to enterprise mobility solutions.',
        features: [
            'Native iOS (Swift) and Android (Kotlin) development',
            'Cross-platform with React Native and Flutter',
            'Offline-first architecture for reliability',
            'Push notifications and real-time updates',
            'App Store optimization (ASO) and launch strategy',
            'Continuous delivery with automated testing pipelines',
        ],
        metrics: [
            { value: '50M+', label: 'Users across our apps' },
            { value: '4.8★', label: 'Average store rating' },
            { value: '99.9%', label: 'Crash-free rate' },
            { value: '<1s', label: 'App launch time' },
        ],
        gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
        accent: '#8b5cf6',
    },
    {
        id: 'web',
        title: 'Web App Development',
        tagline: 'Scalable platforms for the modern web',
        description: 'Scalable, secure, and lightning-fast web platforms built with modern frameworks and deployed on cutting-edge cloud infrastructure. From SaaS dashboards to e-commerce platforms.',
        features: [
            'React, Next.js, and Vue.js frontends',
            'Node.js, Python, and Go backends',
            'Real-time features with WebSockets',
            'Progressive Web App (PWA) capabilities',
            'Microservices and serverless architectures',
            'CI/CD pipelines and infrastructure as code',
        ],
        metrics: [
            { value: '100+', label: 'Web platforms built' },
            { value: '99.99%', label: 'Uptime SLA' },
            { value: '<200ms', label: 'Page load time' },
            { value: '1M+', label: 'Daily active users served' },
        ],
        gradient: 'linear-gradient(135deg, #10b981, #06b6d4)',
        accent: '#10b981',
    },
    {
        id: 'custom',
        title: 'Custom Software Solutions',
        tagline: 'Engineered for your unique challenges',
        description: 'Tailored enterprise-grade systems designed to solve your most complex challenges. We architect solutions that integrate seamlessly with your existing infrastructure.',
        features: [
            'Enterprise architecture and system design',
            'API development and third-party integrations',
            'Data pipeline and ETL engineering',
            'Legacy system modernization',
            'Compliance-ready (HIPAA, SOC 2, GDPR)',
            'Performance optimization and load testing',
        ],
        metrics: [
            { value: '50+', label: 'Enterprise clients' },
            { value: '10x', label: 'Average efficiency gain' },
            { value: '100%', label: 'On-time delivery rate' },
            { value: '3', label: 'Fortune 500 partners' },
        ],
        gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
        accent: '#f59e0b',
    },
    {
        id: 'ai-ml',
        title: 'AI & Machine Learning',
        tagline: 'Data-driven intelligence for smarter decisions',
        description: 'Custom AI/ML models trained on your data to automate processes, predict outcomes, and unlock insights. From computer vision to predictive analytics.',
        features: [
            'Custom model training and fine-tuning',
            'Natural language processing (NLP)',
            'Computer vision and image recognition',
            'Recommendation engines',
            'Anomaly detection and fraud prevention',
            'MLOps and model deployment at scale',
        ],
        metrics: [
            { value: '30+', label: 'AI models deployed' },
            { value: '95%', label: 'Model accuracy (avg)' },
            { value: '100x', label: 'Data processing speed' },
            { value: '$50M+', label: 'Revenue generated for clients' },
        ],
        gradient: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
        accent: '#06b6d4',
    },
    {
        id: 'consulting',
        title: 'Tech Consulting & Strategy',
        tagline: 'Expert guidance for digital transformation',
        description: 'Strategic technology consulting to help you make the right decisions. From architecture reviews to technology stack selection and digital transformation roadmaps.',
        features: [
            'Technology stack evaluation and selection',
            'Architecture review and optimization',
            'Digital transformation roadmap',
            'Team augmentation and training',
            'Security audits and penetration testing',
            'Cloud migration strategy and execution',
        ],
        metrics: [
            { value: '200+', label: 'Companies advised' },
            { value: '85%', label: 'Clients return for more' },
            { value: '15yrs', label: 'Combined leadership experience' },
            { value: '40+', label: 'Industries served' },
        ],
        gradient: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
        accent: '#ec4899',
    },
];

const ServicesPage = () => {
    const pageRef = useRef(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.services-hero__title', { y: 60, opacity: 0, duration: 0.9, ease: 'power3.out' });
            gsap.from('.services-hero__subtitle', { y: 30, opacity: 0, duration: 0.7, delay: 0.2, ease: 'power3.out' });

            document.querySelectorAll('.service-detail').forEach((el, i) => {
                gsap.from(el, {
                    y: 60, opacity: 0, duration: 0.8, ease: 'power3.out',
                    scrollTrigger: { trigger: el, start: 'top 80%' },
                });
            });
        }, pageRef);
        return () => ctx.revert();
    }, []);

    return (
        <div className="services-page" ref={pageRef}>
            <section className="services-hero">
                <div className="container">
                    <h1 className="services-hero__title">
                        Our <span className="gradient-text">Services</span>
                    </h1>
                    <p className="services-hero__subtitle">
                        End-to-end technology solutions from concept to deployment. We bring your vision to life with cutting-edge engineering and beautiful design.
                    </p>
                </div>
            </section>

            <section className="services-details">
                <div className="container">
                    {services.map((service, i) => (
                        <div key={service.id} className={`service-detail ${i % 2 !== 0 ? 'service-detail--reversed' : ''}`} id={service.id}>
                            <div className="service-detail__content">
                                <span className="service-detail__number" style={{ color: service.accent }}>0{i + 1}</span>
                                <h2 className="service-detail__title">{service.title}</h2>
                                <p className="service-detail__tagline" style={{ color: service.accent }}>{service.tagline}</p>
                                <p className="service-detail__desc">{service.description}</p>
                                <ul className="service-detail__features">
                                    {service.features.map((f, j) => (
                                        <li key={j}>
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={service.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="service-detail__metrics" style={{ background: service.gradient }}>
                                {service.metrics.map((m, j) => (
                                    <div key={j} className="service-detail__metric">
                                        <span className="service-detail__metric-value">{m.value}</span>
                                        <span className="service-detail__metric-label">{m.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="section" style={{ textAlign: 'center' }}>
                <div className="container">
                    <h2 className="section-title" style={{ maxWidth: '600px', margin: '0 auto var(--spacing-lg)' }}>
                        Not sure what you need?
                    </h2>
                    <p className="section-subtitle" style={{ maxWidth: '500px', margin: '0 auto var(--spacing-2xl)' }}>
                        Book a free 30-minute consultation and we'll help you find the right solution.
                    </p>
                    <Link to="/contact" className="btn btn-primary btn--lg">Book Free Consultation</Link>
                </div>
            </section>
        </div>
    );
};

export default ServicesPage;
