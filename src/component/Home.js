import SkipLink from './SkipLink';
import UrgencyBar from '../component/UrgencyBar';
import Header from '../component/Header';
import Hero from '../component/Hero';
import StatsStrip from '../component/StatsStrip';
import WhyChoose from '../component/WhyChoose';
import AboutInstructor from '../component/AboutInstructor';
import Curriculum from '../component/Curriculum';
import BundleIncluded from '../component/BundleIncluded';
import Testimonials from '../component/Testimonials';
import ReviewsShowcase from '../component/ReviewsShowcase';
import Pricing from '../component/Pricing';
import FAQ from '../component/FAQ';
import FinalCTA from '../component/FinalCTA';
import Footer from '../component/Footer';
import EnrollmentToast from '../component/EnrollmentToast';

function Home() {
  return (
    <>
      <SkipLink />
      <main id="main" className="overflow-x-clip">
        <UrgencyBar />
        <Header />
        <Hero />
        <StatsStrip />
        <WhyChoose />
        <AboutInstructor />
        <Curriculum />
        <BundleIncluded />
        <Testimonials />
        <ReviewsShowcase />
        <Pricing />
        <FAQ />
        <FinalCTA />
        <Footer />
        <EnrollmentToast />
      </main>
    </>
  );
}

export default Home;
