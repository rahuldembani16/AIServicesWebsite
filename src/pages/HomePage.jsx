import Hero from '../components/Hero';
import Services from '../components/Services';
import TechStack from '../components/TechStack';
import CaseStudies from '../components/CaseStudies';
import Testimonials from '../components/Testimonials';
import WhyChooseUs from '../components/WhyChooseUs';
import Process from '../components/Process';

const HomePage = () => {
    return (
        <>
            <Hero />
            <section className="section section--pattern">
                <Services />
            </section>
            <section className="section">
                <WhyChooseUs />
            </section>
            <section className="section section--alt section--pattern">
                <TechStack />
            </section>
            <section className="section">
                <Process />
            </section>
            <section className="section section--alt">
                <CaseStudies />
            </section>
            <section className="section section--pattern">
                <Testimonials />
            </section>
        </>
    );
};

export default HomePage;
