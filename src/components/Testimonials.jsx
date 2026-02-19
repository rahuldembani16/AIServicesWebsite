import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Testimonials.css';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
    {
        quote: "NexusAI transformed our customer service with their AI voice agents. We've seen a 40% reduction in support costs while improving customer satisfaction scores.",
        name: 'Sarah Chen',
        role: 'CTO, TechVentures Inc.',
        avatar: 'SC',
    },
    {
        quote: "The mobile app they built for us is outstanding. Flawless performance, stunning design, and delivered ahead of schedule. Best development partner we've ever worked with.",
        name: 'Marcus Rivera',
        role: 'CEO, FinEdge',
        avatar: 'MR',
    },
    {
        quote: "Their web platform handles millions of requests daily without breaking a sweat. The architecture is brilliant and the team's expertise is unmatched.",
        name: 'Emily Zhang',
        role: 'VP Engineering, CloudScale',
        avatar: 'EZ',
    },
    {
        quote: "From concept to deployment, NexusAI delivered a custom ERP solution that streamlined our entire operation. Revenue is up 25% since launch.",
        name: 'David Okonkwo',
        role: 'COO, GlobalRetail',
        avatar: 'DO',
    },
    {
        quote: "The AI automation suite they implemented processes data 100x faster than our previous solution. An incredible ROI within just 3 months.",
        name: 'Lisa Petrov',
        role: 'Director of Data, MedAnalytics',
        avatar: 'LP',
    },
    {
        quote: "Working with NexusAI feels like having a world-class engineering team in-house. Their attention to detail and technical excellence is rare to find.",
        name: 'James Blackwell',
        role: 'Founder, StartupLabs',
        avatar: 'JB',
    },
];

const Testimonials = () => {
    const trackRef = useRef(null);
    const sectionRef = useRef(null);
    const [isPaused, setIsPaused] = useState(false);

    // GSAP header reveal - no opacity animation, just Y movement
    useEffect(() => {
        const ctx = gsap.context(() => {
            // Slider slides in from right - no opacity change
            gsap.from('.testimonials__slider', {
                x: 60,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: { trigger: '.testimonials__slider', start: 'top 90%' },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    // Auto-scroll
    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;

        let animationId;
        let position = 0;
        const speed = 0.5;

        const animate = () => {
            if (!isPaused) {
                position -= speed;
                const halfWidth = track.scrollWidth / 2;
                if (Math.abs(position) >= halfWidth) {
                    position = 0;
                }
                track.style.transform = `translateX(${position}px)`;
            }
            animationId = requestAnimationFrame(animate);
        };

        animationId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationId);
    }, [isPaused]);

    const doubled = [...testimonials, ...testimonials];

    return (
        <section className="section testimonials" id="testimonials" ref={sectionRef}>
            <div className="container">
                <div className="testimonials__header">
                    <span className="section-label">Testimonials</span>
                    <h2 className="section-title">
                        Trusted by <span className="gradient-text">industry leaders</span>
                    </h2>
                    <p className="section-subtitle">
                        Don&apos;t just take our word for it &mdash; hear from the teams we&apos;ve helped transform.
                    </p>
                </div>
            </div>

            <div
                className="testimonials__slider"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
            >
                <div className="testimonials__track" ref={trackRef}>
                    {doubled.map((t, i) => (
                        <div key={i} className="testimonial-card glass-card">
                            <div className="testimonial-card__stars">
                                {[...Array(5)].map((_, j) => (
                                    <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill="#f59e0b">
                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                    </svg>
                                ))}
                            </div>
                            <p className="testimonial-card__quote">&ldquo;{t.quote}&rdquo;</p>
                            <div className="testimonial-card__author">
                                <div className="testimonial-card__avatar">{t.avatar}</div>
                                <div>
                                    <div className="testimonial-card__name">{t.name}</div>
                                    <div className="testimonial-card__role">{t.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
