import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './AboutPage.css';

gsap.registerPlugin(ScrollTrigger);

const team = [
    { name: 'Alex Mercer', role: 'CEO & Founder', avatar: 'AM', bio: 'Serial entrepreneur with 15+ years building scalable tech companies and AI-driven products.' },
    { name: 'Sophia Zhang', role: 'CTO', avatar: 'SZ', bio: 'Former Google engineer specializing in distributed systems, ML infrastructure, and cloud architecture.' },
    { name: 'Marcus Johnson', role: 'Head of AI', avatar: 'MJ', bio: 'PhD in Machine Learning from MIT. Published 30+ papers on NLP, computer vision, and reinforcement learning.' },
    { name: 'Elena Vasquez', role: 'Lead Designer', avatar: 'EV', bio: 'Award-winning UX/UI designer with a passion for creating intuitive, beautiful digital experiences.' },
    { name: 'David Kim', role: 'VP Engineering', avatar: 'DK', bio: '10+ years leading engineering teams at Amazon and Stripe. Architect of systems handling 1M+ requests/sec.' },
    { name: 'Sarah Chen', role: 'Head of Mobile', avatar: 'SC', bio: 'Former Apple engineer. Built apps with 50M+ combined downloads across iOS and Android platforms.' },
    { name: 'Omar Rodriguez', role: 'DevOps Lead', avatar: 'OR', bio: 'Cloud infrastructure expert managing deployments across AWS, GCP, and Azure for enterprise clients.' },
    { name: 'Priya Patel', role: 'AI Engineer', avatar: 'PP', bio: 'Specializes in conversational AI, voice agents, and real-time language processing systems.' },
];

const values = [
    { icon: '🎯', title: 'Excellence First', desc: 'We refuse to ship anything less than exceptional. Every pixel, every function, every interaction is crafted with precision.' },
    { icon: '🤝', title: 'Client Partnership', desc: 'Your success is our success. We work as an extension of your team, deeply invested in your outcomes.' },
    { icon: '🚀', title: 'Innovation Driven', desc: 'We stay at the bleeding edge of technology, constantly exploring new tools and techniques to deliver competitive advantages.' },
    { icon: '🛡️', title: 'Security & Trust', desc: 'Enterprise-grade security practices are baked into everything we build. Your data and IP are always protected.' },
    { icon: '📈', title: 'Scalable Solutions', desc: 'We architect for growth. Our solutions handle 10x traffic increases without breaking a sweat.' },
    { icon: '⏱️', title: 'Speed of Delivery', desc: 'Agile methodology with 2-week sprints. You see progress fast and can course-correct early.' },
];

const milestones = [
    { year: '2018', event: 'NexusAI founded in San Francisco with a team of 3 engineers and a vision for AI-powered software.' },
    { year: '2019', event: 'Launched first AI voice agent platform. Secured $2.5M seed funding from top-tier VCs.' },
    { year: '2020', event: 'Grew to 25 employees. Delivered 50+ projects across healthcare, fintech, and e-commerce.' },
    { year: '2021', event: 'Opened offices in New York and London. Crossed $10M in annual revenue.' },
    { year: '2022', event: 'Released proprietary AI framework. Named "Top 10 AI Startups to Watch" by TechCrunch.' },
    { year: '2023', event: 'Reached 150+ completed projects. Expanded into autonomous agents and LLM-powered applications.' },
    { year: '2024', event: 'Launched enterprise AI consulting division. Partnered with 3 Fortune 500 companies.' },
    { year: '2025', event: 'Team of 80+ engineers, designers, and strategists across 4 global offices. 200+ projects delivered.' },
];

const AboutPage = () => {
    const pageRef = useRef(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.about-hero__title', { y: 60, opacity: 0, duration: 0.9, ease: 'power3.out' });
            gsap.from('.about-hero__subtitle', { y: 40, opacity: 0, duration: 0.8, delay: 0.2, ease: 'power3.out' });
            gsap.from('.about-hero__stats .about-stat', { y: 30, opacity: 0, stagger: 0.1, duration: 0.6, delay: 0.4, ease: 'power3.out' });

            gsap.from('.about-value-card', { y: 50, opacity: 0, stagger: 0.1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '.about-values', start: 'top 80%' } });
            gsap.from('.about-team-card', { y: 50, opacity: 0, stagger: 0.08, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: '.about-team', start: 'top 80%' } });
            gsap.from('.about-timeline__item', { x: -40, opacity: 0, stagger: 0.1, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: '.about-timeline', start: 'top 80%' } });
        }, pageRef);
        return () => ctx.revert();
    }, []);

    return (
        <div className="about-page" ref={pageRef}>
            {/* Hero */}
            <section className="about-hero">
                <div className="container">
                    <h1 className="about-hero__title">
                        We're building the future of <span className="gradient-text">intelligent software</span>
                    </h1>
                    <p className="about-hero__subtitle">
                        NexusAI is a team of 80+ world-class engineers, designers, and AI researchers dedicated to creating software that transforms industries and delights users.
                    </p>
                    <div className="about-hero__stats">
                        <div className="about-stat">
                            <span className="about-stat__number">200+</span>
                            <span className="about-stat__label">Projects Delivered</span>
                        </div>
                        <div className="about-stat">
                            <span className="about-stat__number">80+</span>
                            <span className="about-stat__label">Team Members</span>
                        </div>
                        <div className="about-stat">
                            <span className="about-stat__number">4</span>
                            <span className="about-stat__label">Global Offices</span>
                        </div>
                        <div className="about-stat">
                            <span className="about-stat__number">98%</span>
                            <span className="about-stat__label">Client Satisfaction</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="section about-values">
                <div className="container">
                    <span className="section-label">Our Values</span>
                    <h2 className="section-title">What drives everything we do</h2>
                    <div className="about-values__grid">
                        {values.map((v, i) => (
                            <div key={i} className="about-value-card">
                                <span className="about-value-card__icon">{v.icon}</span>
                                <h3>{v.title}</h3>
                                <p>{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="section about-timeline-section">
                <div className="container">
                    <span className="section-label">Our Journey</span>
                    <h2 className="section-title">From startup to industry leader</h2>
                    <div className="about-timeline">
                        {milestones.map((m, i) => (
                            <div key={i} className="about-timeline__item">
                                <span className="about-timeline__year">{m.year}</span>
                                <div className="about-timeline__dot" />
                                <p className="about-timeline__event">{m.event}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="section about-team">
                <div className="container">
                    <span className="section-label">Our Team</span>
                    <h2 className="section-title">Meet the minds behind NexusAI</h2>
                    <p className="section-subtitle" style={{ marginBottom: 'var(--spacing-3xl)' }}>
                        A diverse team of engineers, designers, and strategists from world-leading companies.
                    </p>
                    <div className="about-team__grid">
                        {team.map((t, i) => (
                            <div key={i} className="about-team-card">
                                <div className="about-team-card__avatar">{t.avatar}</div>
                                <h3 className="about-team-card__name">{t.name}</h3>
                                <span className="about-team-card__role">{t.role}</span>
                                <p className="about-team-card__bio">{t.bio}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section about-cta">
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2 className="section-title" style={{ maxWidth: '600px', margin: '0 auto var(--spacing-lg)' }}>
                        Ready to work with our team?
                    </h2>
                    <p className="section-subtitle" style={{ maxWidth: '500px', margin: '0 auto var(--spacing-2xl)' }}>
                        Let's discuss how NexusAI can help you build something extraordinary.
                    </p>
                    <Link to="/contact" className="btn btn-primary btn--lg">
                        Get in Touch
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;
