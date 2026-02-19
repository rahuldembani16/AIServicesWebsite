import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Footer.css';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        service: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);
    const sectionRef = useRef(null);

    // GSAP scroll reveals
    useEffect(() => {
        const ctx = gsap.context(() => {
            // CTA section slide in from left - no opacity
            gsap.from('.footer__cta-section', {
                x: -30,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: { trigger: '.footer__top', start: 'top 90%' },
            });

            // Form slide in from right - no opacity
            gsap.from('.footer__form-wrapper', {
                x: 30,
                duration: 0.8,
                delay: 0.15,
                ease: 'power3.out',
                scrollTrigger: { trigger: '.footer__top', start: 'top 90%' },
            });

            // Bottom links stagger - no opacity
            gsap.from('.footer__bottom > *', {
                y: 20,
                duration: 0.6,
                stagger: 0.08,
                ease: 'power3.out',
                scrollTrigger: { trigger: '.footer__bottom', start: 'top 95%' },
            });

            // Glow pulse
            gsap.to('.footer__glow', {
                scale: 1.2,
                opacity: 0.6,
                duration: 4,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    const handleStepChange = (newStep) => {
        setStep(newStep);
        // Animate step transition
        gsap.fromTo(
            '.footer__form-slides',
            { opacity: 0.7 },
            { opacity: 1, duration: 0.3, ease: 'power2.out' }
        );
    };

    const serviceOptions = [
        'AI Voice Agents & Automation',
        'Mobile App Development',
        'Web App Development',
        'Custom Software Solutions',
        'Other / Not sure',
    ];

    return (
        <footer className="footer" id="contact" ref={sectionRef}>
            <div className="footer__glow" />

            <div className="container">
                <div className="footer__top">
                    <div className="footer__cta-section">
                        <span className="section-label">Get Started</span>
                        <h2 className="footer__cta-title">
                            Ready to build something <span className="gradient-text">extraordinary</span>?
                        </h2>
                        <p className="footer__cta-desc">
                            Tell us about your project and we'll get back to you within 24 hours with a tailored proposal.
                        </p>
                    </div>

                    <div className="footer__form-wrapper glass-card">
                        {submitted ? (
                            <div className="footer__form-success">
                                <div className="footer__form-success-icon">✓</div>
                                <h3>Thank you!</h3>
                                <p>We'll be in touch within 24 hours.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                <div className="footer__form-steps">
                                    <div className="footer__form-step-indicators">
                                        {[1, 2, 3].map((s) => (
                                            <div
                                                key={s}
                                                className={`footer__form-step-dot ${step >= s ? 'active' : ''}`}
                                            />
                                        ))}
                                    </div>

                                    <div
                                        className="footer__form-slides"
                                        style={{ transform: `translateX(-${(step - 1) * 100}%)` }}
                                    >
                                        {/* Step 1 */}
                                        <div className="footer__form-slide">
                                            <h3 className="footer__form-title">Let's start with your info</h3>
                                            <div className="footer__form-group">
                                                <label className="footer__form-label">Full Name</label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    placeholder="John Doe"
                                                    className="footer__form-input"
                                                    required
                                                />
                                            </div>
                                            <div className="footer__form-group">
                                                <label className="footer__form-label">Email Address</label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    placeholder="john@company.com"
                                                    className="footer__form-input"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        {/* Step 2 */}
                                        <div className="footer__form-slide">
                                            <h3 className="footer__form-title">What do you need?</h3>
                                            <div className="footer__form-options">
                                                {serviceOptions.map((option) => (
                                                    <button
                                                        key={option}
                                                        type="button"
                                                        className={`footer__form-option ${formData.service === option ? 'active' : ''}`}
                                                        onClick={() => setFormData({ ...formData, service: option })}
                                                    >
                                                        {option}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Step 3 */}
                                        <div className="footer__form-slide">
                                            <h3 className="footer__form-title">Tell us more</h3>
                                            <div className="footer__form-group">
                                                <label className="footer__form-label">Project Details</label>
                                                <textarea
                                                    name="message"
                                                    value={formData.message}
                                                    onChange={handleChange}
                                                    placeholder="Describe your project, goals, timeline..."
                                                    className="footer__form-input footer__form-textarea"
                                                    rows="5"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="footer__form-actions">
                                    {step > 1 && (
                                        <button
                                            type="button"
                                            className="btn btn-secondary"
                                            onClick={() => handleStepChange(step - 1)}
                                        >
                                            Back
                                        </button>
                                    )}
                                    {step < 3 ? (
                                        <button
                                            type="button"
                                            className="btn btn-primary"
                                            onClick={() => handleStepChange(step + 1)}
                                            disabled={step === 1 && (!formData.name || !formData.email)}
                                        >
                                            Continue
                                        </button>
                                    ) : (
                                        <button type="submit" className="btn btn-primary">
                                            Send Message
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                                            </svg>
                                        </button>
                                    )}
                                </div>
                            </form>
                        )}
                    </div>
                </div>

                <div className="footer__divider" />

                <div className="footer__bottom">
                    <div className="footer__brand">
                        <span className="navbar__logo" style={{ fontSize: '1.25rem' }}>
                            <span className="navbar__logo-icon">◆</span>
                            <span className="navbar__logo-text">Nexus<span className="gradient-text">AI</span></span>
                        </span>
                        <p className="footer__brand-desc">
                            Building the future of digital experiences and AI-powered solutions.
                        </p>
                    </div>

                    <div className="footer__links-group">
                        <h4 className="footer__links-title">Company</h4>
                        <ul className="footer__links">
                            <li><a href="#services">Services</a></li>
                            <li><a href="#work">Work</a></li>
                            <li><a href="#testimonials">About</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>

                    <div className="footer__links-group">
                        <h4 className="footer__links-title">Services</h4>
                        <ul className="footer__links">
                            <li><a href="#services">AI Voice Agents</a></li>
                            <li><a href="#services">Mobile Apps</a></li>
                            <li><a href="#services">Web Platforms</a></li>
                            <li><a href="#services">Custom Software</a></li>
                        </ul>
                    </div>

                    <div className="footer__links-group">
                        <h4 className="footer__links-title">Connect</h4>
                        <div className="footer__socials">
                            <a href="#" className="footer__social" aria-label="Twitter">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            </a>
                            <a href="#" className="footer__social" aria-label="LinkedIn">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                            </a>
                            <a href="#" className="footer__social" aria-label="GitHub">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="footer__copyright">
                    <p>© {new Date().getFullYear()} NexusAI. All rights reserved.</p>
                    <div className="footer__copyright-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
