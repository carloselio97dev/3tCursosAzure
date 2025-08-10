
import Benefits from '@/components/Benefits';
import Countdown from '@/components/Countdown';
import ExitIntentPopup from '@/components/ExitIntentPopup';
import Faq from '@/components/Faq';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import FooterCta from '@/components/FooterCta';
import Hero from '@/components/Hero';
import LeadForm from '@/components/LeadForm';
import Pricing from '@/components/Pricing';
import ProblemSolution from '@/components/ProblemSolution';
import Testimonials from '@/components/Testimonials';
import VideoSection from '@/components/VideoSection';

export default function Home() {
  return (
    <>
      <Hero />
      <ProblemSolution/>
      <Benefits />
      <VideoSection />
      <LeadForm />
      <Testimonials />
      <Countdown />
      <Pricing />
      <Faq />
      <FooterCta />
      <FloatingWhatsApp />
      <ExitIntentPopup />
    </>
  );
}
