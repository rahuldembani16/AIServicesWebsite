import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './WhyChooseUs.css';

gsap.registerPlugin(ScrollTrigger);

const reasons = [
    {
        number: '01',
        title: 'Battle-Tested Engineering',
        desc: 'Our team has shipped 200+ projects. We bring deep expertise in scalability, security, and performance to every engagement.',
        icon: '\u26A1',
    },
    {
        number: '02',
        title: 'AI-Native Approach',
        desc: "AI isn't an add-on for us. It's woven into our DNA. We leverage the latest in ML, NLP, and generative AI to give you a competitive edge.",
        icon: '\u{1F9E0}',
    },
    {
        number: '03',
        title: 'Design That Converts',
        desc: 'Our designers have won 15+ industry awards. We create interfaces that are not just beautiful, but drive measurable business outcomes.',
        icon: '\u{1F3A8}',
    },
    {
        number: '04',
        title: 'Transparent Communication',
        desc: "Weekly demos, real-time project dashboards, and dedicated Slack channels. You're never in the dark about your project status.",
        icon: '\u{1F4AC}',
    },
    {
        number: '05',
        title: 'On-Time, On-Budget',
        desc: "We have a 100% on-time delivery rate. Fixed-price contracts with no surprise billing. We eat scope creep so you don't have to.",
        icon: '\u{1F3AF}',
    },
    {
        number: '06',
        title: 'Post-Launch Support',
        desc: "Our relationship doesn't end at launch. We provide 90 days of free support, plus ongoing maintenance packages to keep you ahead.",
        icon: '\u{1F6E1}\uFE0F',
    },
];

const WhyChooseUs = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Only Y animation, no opacity changes
            gsap.from('.why-card', {
                y: 30,
                stagger: 0.08,
                duration: 0.6,
                ease: 'power3.out',
                scrollTrigger: { trigger: '.why-grid', start: 'top 90%' },
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section className="section why-section" ref={sectionRef} id="why">
            <div className="container">
                <span className="section-label">Why NexusAI</span>
                <h2 className="section-title">Why clients choose us over the rest</h2>
                <p className="section-subtitle" style={{ maxWidth: '600px', margin: '0 auto var(--spacing-3xl)' }}>
                    We are not just developers &mdash; we are your strategic technology partner.
                </p>
                <div className="why-grid">
                    {reasons.map((r, i) => (
                        <div key={i} className="why-card">
                            <div className="why-card__top">
                                <span className="why-card__icon">{r.icon}</span>
                                <span className="why-card__number">{r.number}</span>
                            </div>
                            <h3 className="why-card__title">{r.title}</h3>
                            <p className="why-card__desc">{r.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
