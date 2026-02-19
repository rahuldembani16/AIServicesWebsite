import { useEffect, useRef, useState } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import gsap from 'gsap';
import { useMagnetic } from '../hooks/useAnimations';
import './Hero.css';

const Hero = () => {
    const heroRef = useRef(null);
    const titleRef = useRef(null);
    const ctaRef = useRef(null);
    const cta2Ref = useRef(null);
    const glow1Ref = useRef(null);
    const glow2Ref = useRef(null);
    const glow3Ref = useRef(null);
    const [init, setInit] = useState(false);

    // Magnetic hover on CTA buttons
    useMagnetic(ctaRef, 0.3);
    useMagnetic(cta2Ref, 0.25);

    useEffect(() => {
        initParticlesEngine(async (engine) => {
            await loadSlim(engine);
        }).then(() => {
            setInit(true);
        });
    }, []);

    // Staggered hero entrance with GSAP timeline
    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ delay: 0.3 });

            tl.from('.hero__badge', {
                y: 20,
                duration: 0.7,
                ease: 'power3.out',
            })
                .from(
                    '.hero__title .line',
                    {
                        y: 40,
                        rotateX: -20,
                        transformOrigin: 'top center',
                        duration: 0.9,
                        stagger: 0.12,
                        ease: 'power3.out',
                    },
                    '-=0.3'
                )
                .from(
                    '.hero__subtitle',
                    {
                        y: 20,
                        duration: 0.7,
                        ease: 'power3.out',
                    },
                    '-=0.4'
                )
                .from(
                    '.hero__actions .btn',
                    {
                        y: 20,
                        scale: 0.95,
                        duration: 0.6,
                        stagger: 0.1,
                        ease: 'back.out(1.7)',
                    },
                    '-=0.3'
                )
                .from(
                    '.hero__stats',
                    {
                        y: 20,
                        duration: 0.7,
                        ease: 'power3.out',
                    },
                    '-=0.3'
                )
                .from(
                    '.hero__stat-number',
                    {
                        scale: 0.5,
                        duration: 0.5,
                        stagger: 0.1,
                        ease: 'back.out(2)',
                    },
                    '-=0.3'
                )
                .from(
                    '.hero__scroll-indicator',
                    {
                        y: 20,
                        duration: 0.5,
                        ease: 'power2.out',
                    },
                    '-=0.2'
                );

            // Floating glow orbs parallax
            gsap.to('.hero__glow--1', {
                y: -60,
                x: 30,
                duration: 6,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            });
            gsap.to('.hero__glow--2', {
                y: 50,
                x: -40,
                duration: 8,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            });
            gsap.to('.hero__glow--3', {
                y: -40,
                x: 50,
                duration: 7,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            });

            // Animated counters
            const counters = [
                { el: '.hero__stat:nth-child(1) .hero__stat-number', target: 150, suffix: '+' },
                { el: '.hero__stat:nth-child(3) .hero__stat-number', target: 98, suffix: '%' },
                { el: '.hero__stat:nth-child(5) .hero__stat-number', target: 40, suffix: '+' },
            ];

            counters.forEach(({ el, target, suffix }) => {
                const element = document.querySelector(el);
                if (!element) return;
                const obj = { value: 0 };
                tl.to(
                    obj,
                    {
                        value: target,
                        duration: 1.5,
                        ease: 'power2.out',
                        onUpdate: () => {
                            element.textContent = Math.round(obj.value) + suffix;
                        },
                    },
                    '-=1.2'
                );
            });
        }, heroRef);

        return () => ctx.revert();
    }, []);

    // Parallax on scroll
    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            const hero = heroRef.current;
            if (!hero || scrollY > window.innerHeight) return;

            gsap.set('.hero__content', {
                y: scrollY * 0.3,
                opacity: 1 - scrollY / (window.innerHeight * 0.8),
            });
            gsap.set('.hero__particles', {
                y: scrollY * 0.15,
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const particlesOptions = {
        fullScreen: false,
        background: { color: { value: 'transparent' } },
        fpsLimit: 60,
        particles: {
            number: { value: 70, density: { enable: true, area: 900 } },
            color: { value: ['#3b82f6', '#8b5cf6', '#10b981'] },
            shape: { type: 'circle' },
            opacity: { value: { min: 0.15, max: 0.4 }, animation: { enable: true, speed: 0.5, sync: false } },
            size: { value: { min: 1.5, max: 4 } },
            links: {
                enable: true,
                distance: 150,
                color: '#93a3b8',
                opacity: 0.2,
                width: 1,
            },
            move: {
                enable: true,
                speed: 0.8,
                direction: 'none',
                outModes: { default: 'bounce' },
            },
        },
        interactivity: {
            events: {
                onHover: { enable: true, mode: 'grab' },
                onClick: { enable: true, mode: 'push' },
            },
            modes: {
                grab: { distance: 180, links: { opacity: 0.4 } },
                push: { quantity: 3 },
            },
        },
        detectRetina: true,
    };

    return (
        <section className="hero" ref={heroRef} id="hero">
            <div className="hero__particles">
                {init && (
                    <Particles id="hero-particles" options={particlesOptions} />
                )}
            </div>

            <div className="hero__glow hero__glow--1" ref={glow1Ref} />
            <div className="hero__glow hero__glow--2" ref={glow2Ref} />
            <div className="hero__glow hero__glow--3" ref={glow3Ref} />

            <div className="hero__content container">
                <div className="hero__badge">
                    <span className="hero__badge-dot" />
                    AI-Powered Development Agency
                </div>

                <h1 className="hero__title" ref={titleRef}>
                    <span className="line">We Build the Future of</span>
                    <span className="line">
                        <span className="gradient-text">Digital Experiences</span> & <span className="gradient-text">AI</span>
                    </span>
                </h1>

                <p className="hero__subtitle">
                    From intelligent voice agents to scalable web platforms — we craft premium digital solutions that transform businesses and delight users.
                </p>

                <div className="hero__actions">
                    <a href="#contact" className="btn btn-primary btn--lg" ref={ctaRef}>
                        Start Your Project
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                    <a href="#work" className="btn btn-secondary btn--lg" ref={cta2Ref}>
                        View Our Work
                    </a>
                </div>

                <div className="hero__stats">
                    <div className="hero__stat">
                        <span className="hero__stat-number">0+</span>
                        <span className="hero__stat-label">Projects Delivered</span>
                    </div>
                    <div className="hero__stat-divider" />
                    <div className="hero__stat">
                        <span className="hero__stat-number">0%</span>
                        <span className="hero__stat-label">Client Satisfaction</span>
                    </div>
                    <div className="hero__stat-divider" />
                    <div className="hero__stat">
                        <span className="hero__stat-number">0+</span>
                        <span className="hero__stat-label">AI Solutions Live</span>
                    </div>
                </div>
            </div>

            <div className="hero__scroll-indicator">
                <div className="hero__scroll-mouse">
                    <div className="hero__scroll-dot" />
                </div>
                <span>Scroll to explore</span>
            </div>
        </section>
    );
};

export default Hero;
