import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import './ContactPage.css';

gsap.registerPlugin();

const faqs = [
    { q: 'How much does a typical project cost?', a: 'Project costs vary widely based on scope. Small apps start around $25K, while enterprise platforms can range from $100K–$500K+. We provide detailed estimates after our free consultation.' },
    { q: 'How long does a project take?', a: 'Timelines depend on complexity. A mobile app MVP takes 8–12 weeks. A full web platform takes 3–6 months. Enterprise projects may span 6–12 months with phased delivery.' },
    { q: 'Do you work with startups?', a: 'Absolutely! We love working with startups and offer flexible engagement models, including equity-based partnerships for exceptional ideas. Many of our biggest clients started as early-stage startups.' },
    { q: 'What technologies do you use?', a: 'We are technology-agnostic and choose the best tools for each project. Our core stack includes React, Next.js, Node.js, Python, Go, Swift, Kotlin, TensorFlow, and PyTorch, deployed on AWS, GCP, or Azure.' },
    { q: 'Do you offer ongoing support?', a: 'Yes! We offer maintenance packages starting at $3K/month that include bug fixes, performance monitoring, feature updates, security patches, and 24/7 critical issue response.' },
    { q: 'Can you integrate with our existing systems?', a: 'Yes. We specialize in integrating with CRMs (Salesforce, HubSpot), payment systems (Stripe, Square), ERPs, and custom APIs. We handle complex legacy system integrations regularly.' },
];

const ContactPage = () => {
    const pageRef = useRef(null);
    const [form, setForm] = useState({ name: '', email: '', company: '', budget: '', service: '', message: '' });
    const [openFaq, setOpenFaq] = useState(null);
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => { window.scrollTo(0, 0); }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.contact-hero__title', { y: 60, opacity: 0, duration: 0.9, ease: 'power3.out' });
            gsap.from('.contact-hero__subtitle', { y: 30, opacity: 0, duration: 0.7, delay: 0.2, ease: 'power3.out' });
            gsap.from('.contact-info-card', { y: 30, opacity: 0, stagger: 0.1, duration: 0.6, delay: 0.3, ease: 'power3.out' });
        }, pageRef);
        return () => ctx.revert();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="contact-page" ref={pageRef}>
            <section className="contact-hero">
                <div className="container">
                    <h1 className="contact-hero__title">Let's build something <span className="gradient-text">extraordinary</span></h1>
                    <p className="contact-hero__subtitle">
                        Whether you have a detailed spec or just an idea on a napkin — we'd love to hear from you. Free consultation, no obligations.
                    </p>
                    <div className="contact-info-cards">
                        <div className="contact-info-card">
                            <span className="contact-info-card__icon">📧</span>
                            <h3>Email Us</h3>
                            <p>hello@nexusai.com</p>
                        </div>
                        <div className="contact-info-card">
                            <span className="contact-info-card__icon">📞</span>
                            <h3>Call Us</h3>
                            <p>+1 (555) 123-4567</p>
                        </div>
                        <div className="contact-info-card">
                            <span className="contact-info-card__icon">📍</span>
                            <h3>Visit Us</h3>
                            <p>San Francisco, CA</p>
                        </div>
                        <div className="contact-info-card">
                            <span className="contact-info-card__icon">⏰</span>
                            <h3>Business Hours</h3>
                            <p>Mon–Fri, 9am–6pm PST</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section contact-form-section">
                <div className="container">
                    <div className="contact-layout">
                        <div className="contact-form-wrapper">
                            <h2>Send us a message</h2>
                            <p className="contact-form-subtitle">Fill in the form below and we'll get back to you within 24 hours.</p>
                            {!submitted ? (
                                <form onSubmit={handleSubmit} className="contact-form">
                                    <div className="contact-form__row">
                                        <div className="contact-form__group">
                                            <label>Full Name *</label>
                                            <input type="text" required placeholder="John Doe" className="contact-form__input"
                                                value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                                        </div>
                                        <div className="contact-form__group">
                                            <label>Email Address *</label>
                                            <input type="email" required placeholder="john@company.com" className="contact-form__input"
                                                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                                        </div>
                                    </div>
                                    <div className="contact-form__row">
                                        <div className="contact-form__group">
                                            <label>Company</label>
                                            <input type="text" placeholder="Acme Inc." className="contact-form__input"
                                                value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
                                        </div>
                                        <div className="contact-form__group">
                                            <label>Budget Range</label>
                                            <select className="contact-form__input contact-form__select"
                                                value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })}>
                                                <option value="">Select budget range</option>
                                                <option value="<25k">Under $25,000</option>
                                                <option value="25k-50k">$25,000 – $50,000</option>
                                                <option value="50k-100k">$50,000 – $100,000</option>
                                                <option value="100k-250k">$100,000 – $250,000</option>
                                                <option value=">250k">$250,000+</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="contact-form__group">
                                        <label>Service Needed</label>
                                        <select className="contact-form__input contact-form__select"
                                            value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}>
                                            <option value="">Select a service</option>
                                            <option value="ai-voice">AI Voice Agents & Automation</option>
                                            <option value="mobile">Mobile App Development</option>
                                            <option value="web">Web App Development</option>
                                            <option value="custom">Custom Software Solutions</option>
                                            <option value="ai-ml">AI & Machine Learning</option>
                                            <option value="consulting">Tech Consulting & Strategy</option>
                                        </select>
                                    </div>
                                    <div className="contact-form__group">
                                        <label>Project Details *</label>
                                        <textarea required rows="5" placeholder="Tell us about your project, goals, and timeline..."
                                            className="contact-form__input contact-form__textarea"
                                            value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                                    </div>
                                    <button type="submit" className="btn btn-primary btn--lg" style={{ width: '100%' }}>
                                        Send Message
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>
                                    </button>
                                </form>
                            ) : (
                                <div className="contact-success">
                                    <div className="contact-success__icon">✓</div>
                                    <h3>Message Sent!</h3>
                                    <p>Thank you for reaching out. Our team will review your message and get back to you within 24 hours.</p>
                                </div>
                            )}
                        </div>

                        <div className="contact-faq">
                            <h2>Frequently Asked Questions</h2>
                            <div className="contact-faq__list">
                                {faqs.map((faq, i) => (
                                    <div key={i} className={`contact-faq__item ${openFaq === i ? 'open' : ''}`}>
                                        <button className="contact-faq__q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                                            {faq.q}
                                            <span className="contact-faq__toggle">{openFaq === i ? '−' : '+'}</span>
                                        </button>
                                        {openFaq === i && <p className="contact-faq__a">{faq.a}</p>}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ContactPage;
