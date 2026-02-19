import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './TechStack.css';

gsap.registerPlugin(ScrollTrigger);

const techs = [
    { name: 'React', color: '#61DAFB' },
    { name: 'Node.js', color: '#339933' },
    { name: 'Python', color: '#3776AB' },
    { name: 'OpenAI', color: '#412991' },
    { name: 'AWS', color: '#FF9900' },
    { name: 'Swift', color: '#F05138' },
    { name: 'Flutter', color: '#02569B' },
    { name: 'TypeScript', color: '#3178C6' },
    { name: 'PostgreSQL', color: '#4169E1' },
    { name: 'Docker', color: '#2496ED' },
    { name: 'Kubernetes', color: '#326CE5' },
    { name: 'TensorFlow', color: '#FF6F00' },
    { name: 'Next.js', color: '#000000' },
    { name: 'GraphQL', color: '#E10098' },
    { name: 'Redis', color: '#DC382D' },
    { name: 'Firebase', color: '#FFCA28' },
];

const TechStack = () => {
    const sectionRef = useRef(null);
    const doubled = [...techs, ...techs];

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Header animation - no opacity
            gsap.from('.tech-stack__header .section-label', {
                y: 20,
                duration: 0.6,
                scrollTrigger: { trigger: '.tech-stack__header', start: 'top 90%' },
            });

            gsap.from('.tech-stack__header .section-title', {
                y: 20,
                duration: 0.8,
                delay: 0.15,
                scrollTrigger: { trigger: '.tech-stack__header', start: 'top 90%' },
            });

            // Marquee wrapper slides in from scale - no opacity
            gsap.from('.tech-stack__marquee-wrapper', {
                scale: 0.95,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: { trigger: '.tech-stack__marquee-wrapper', start: 'top 90%' },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="tech-stack" ref={sectionRef}>
            <div className="container">
                <div className="tech-stack__header">
                    <span className="section-label">Technology</span>
                    <h2 className="section-title" style={{ textAlign: 'center' }}>
                        Built with the <span className="gradient-text">best tools</span>
                    </h2>
                </div>
            </div>

            <div className="tech-stack__marquee-wrapper">
                <div className="tech-stack__fade tech-stack__fade--left" />
                <div className="tech-stack__fade tech-stack__fade--right" />

                <div className="tech-stack__marquee">
                    <div className="tech-stack__track">
                        {doubled.map((tech, i) => (
                            <div key={i} className="tech-stack__item">
                                <span
                                    className="tech-stack__dot"
                                    style={{ background: tech.color, boxShadow: `0 0 12px ${tech.color}40` }}
                                />
                                <span className="tech-stack__name">{tech.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="tech-stack__marquee tech-stack__marquee--reverse">
                    <div className="tech-stack__track tech-stack__track--reverse">
                        {[...doubled].reverse().map((tech, i) => (
                            <div key={i} className="tech-stack__item">
                                <span
                                    className="tech-stack__dot"
                                    style={{ background: tech.color, boxShadow: `0 0 12px ${tech.color}40` }}
                                />
                                <span className="tech-stack__name">{tech.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TechStack;
