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
            <Services />
            <WhyChooseUs />
            <TechStack />
            <Process />
            <CaseStudies />
            <Testimonials />
        </>
    );
};

export default HomePage;
