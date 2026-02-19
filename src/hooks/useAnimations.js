import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * GSAP Scroll-triggered fade-in + slide-up for multiple elements
 */
export function useScrollReveal(selector = '.gsap-reveal', options = {}) {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const elements = containerRef.current?.querySelectorAll(selector);
            if (!elements?.length) return;

            gsap.fromTo(
                elements,
                {
                    y: options.y ?? 60,
                    opacity: 0,
                    scale: options.scale ?? 1,
                    rotateX: options.rotateX ?? 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    rotateX: 0,
                    duration: options.duration ?? 0.9,
                    stagger: options.stagger ?? 0.15,
                    ease: options.ease ?? 'power3.out',
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: options.start ?? 'top 85%',
                        end: options.end ?? 'bottom 20%',
                        toggleActions: 'play none none none',
                    },
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return containerRef;
}

/**
 * 3D Tilt effect on mouse move
 */
export function useTilt(ref, intensity = 10) {
    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const handleMove = (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -intensity;
            const rotateY = ((x - centerX) / centerX) * intensity;

            gsap.to(el, {
                rotateX,
                rotateY,
                transformPerspective: 1000,
                duration: 0.4,
                ease: 'power2.out',
            });
        };

        const handleLeave = () => {
            gsap.to(el, {
                rotateX: 0,
                rotateY: 0,
                duration: 0.6,
                ease: 'elastic.out(1, 0.5)',
            });
        };

        el.addEventListener('mousemove', handleMove);
        el.addEventListener('mouseleave', handleLeave);

        return () => {
            el.removeEventListener('mousemove', handleMove);
            el.removeEventListener('mouseleave', handleLeave);
        };
    }, [ref, intensity]);
}

/**
 * Magnetic hover effect for buttons
 */
export function useMagnetic(ref, strength = 0.35) {
    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const handleMove = (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(el, {
                x: x * strength,
                y: y * strength,
                duration: 0.3,
                ease: 'power2.out',
            });
        };

        const handleLeave = () => {
            gsap.to(el, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: 'elastic.out(1, 0.4)',
            });
        };

        el.addEventListener('mousemove', handleMove);
        el.addEventListener('mouseleave', handleLeave);

        return () => {
            el.removeEventListener('mousemove', handleMove);
            el.removeEventListener('mouseleave', handleLeave);
        };
    }, [ref, strength]);
}

/**
 * Animated counter that counts up when scrolled into view
 */
export function useCountUp(ref, target, duration = 2) {
    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const obj = { value: 0 };

        ScrollTrigger.create({
            trigger: el,
            start: 'top 90%',
            once: true,
            onEnter: () => {
                gsap.to(obj, {
                    value: target,
                    duration,
                    ease: 'power2.out',
                    onUpdate: () => {
                        el.textContent = Math.round(obj.value) + (el.dataset.suffix || '');
                    },
                });
            },
        });
    }, [ref, target, duration]);
}

/**
 * Parallax effect on scroll  
 */
export function useParallax(ref, speed = 0.3) {
    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        gsap.to(el, {
            y: speed * 200,
            ease: 'none',
            scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
            },
        });
    }, [ref, speed]);
}

/**
 * Staggered text reveal (word by word)
 */
export function useTextReveal(ref, options = {}) {
    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const text = el.textContent;
        const words = text.split(' ');
        el.innerHTML = words
            .map((word) => `<span class="word-wrap"><span class="word">${word}</span></span>`)
            .join(' ');

        const wordEls = el.querySelectorAll('.word');

        gsap.fromTo(
            wordEls,
            { y: '110%', opacity: 0 },
            {
                y: '0%',
                opacity: 1,
                duration: options.duration ?? 0.6,
                stagger: options.stagger ?? 0.04,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: options.start ?? 'top 85%',
                    toggleActions: 'play none none none',
                },
            }
        );
    }, []);
}

/**
 * Horizontal scroll-in from left or right
 */
export function useSlideIn(ref, direction = 'left', options = {}) {
    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const xFrom = direction === 'left' ? -100 : 100;

        gsap.fromTo(
            el,
            { x: xFrom, opacity: 0 },
            {
                x: 0,
                opacity: 1,
                duration: options.duration ?? 1,
                ease: options.ease ?? 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    toggleActions: 'play none none none',
                },
            }
        );
    }, []);
}
