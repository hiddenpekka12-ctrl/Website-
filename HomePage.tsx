import Hero from '../sections/Hero';
import WhyChooseUs from '../sections/WhyChooseUs';
import Specialities from '../sections/Specialities';
import Approach from '../sections/Approach';
import Testimonials from '../sections/Testimonials';
import ConsultationProcess from '../sections/ConsultationProcess';
import FAQSection from '../sections/FAQSection';
import FinalCTA from '../sections/FinalCTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <Specialities />
      <Approach />
      <Testimonials />
      <ConsultationProcess />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
