import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Process.css';

gsap.registerPlugin(ScrollTrigger);

const steps = [
    {
        step: '01',
        title: 'Discovery & Strategy',
        desc: 'We start with a deep-dive into your business, goals, and users. Research, competitive analysis, and technical feasibility study to build a rock-solid strategy.',
        duration: '1\u20132 weeks',
        deliverables: ['Project brief', 'User personas', 'Tech stack recommendation', 'Cost estimate'],
    },
    {
        step: '02',
        title: 'Design & Prototyping',
        desc: "Our design team creates wireframes, high-fidelity mockups, and interactive prototypes. You see exactly what you are getting before a single line of code is written.",
        duration: '2\u20133 weeks',
        deliverables: ['Wireframes', 'UI/UX design', 'Interactive prototype', 'Design system'],
    },
    {
        step: '03',
        title: 'Development & Testing',
        desc: 'Agile sprints with bi-weekly demos. Our engineers build, test, and iterate based on your feedback. Automated testing ensures quality at every step.',
        duration: '6\u201312 weeks',
        deliverables: ['Working software', 'Sprint demos', 'Test reports', 'API documentation'],
    },
    {
        step: '04',
        title: 'Launch & Optimize',
        desc: 'We handle deployment, monitoring, and optimization. Post-launch analytics and performance tuning ensure your product keeps improving.',
        duration: '1\u20132 weeks',
        deliverables: ['Production deployment', 'Monitoring setup', 'Performance report', 'Training session'],
    },
];

const Process = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Only Y animation, no opacity changes
            gsap.from('.process-step', {
                y: 30,
                stagger: 0.1,
                duration: 0.7,
                ease: 'power3.out',
                scrollTrigger: { trigger: '.process-steps', start: 'top 90%' },
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section className="section process-section" ref={sectionRef} id="process">
            <div className="container">
                <span className="section-label">Our Process</span>
                <h2 className="section-title">How we bring your vision to life</h2>
                <p className="section-subtitle" style={{ maxWidth: '600px', margin: '0 auto var(--spacing-3xl)' }}>
                    A proven 4-step process refined over 200+ successful projects.
                </p>
                <div className="process-steps">
                    {steps.map((s, i) => (
                        <div key={i} className="process-step">
                            <div className="process-step__header">
                                <span className="process-step__number">{s.step}</span>
                                <span className="process-step__duration">{s.duration}</span>
                            </div>
                            <h3 className="process-step__title">{s.title}</h3>
                            <p className="process-step__desc">{s.desc}</p>
                            <div className="process-step__deliverables">
                                <span className="process-step__deliverables-label">Deliverables:</span>
                                <div className="process-step__tags">
                                    {s.deliverables.map((d, j) => (
                                        <span key={j} className="process-step__tag">{d}</span>
                                    ))}
                                </div>
                            </div>
                            {i < steps.length - 1 && <div className="process-step__connector" />}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Process;
