import dynamic from 'next/dynamic';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import CursorGlow from '@/components/ui/CursorGlow';
import CircuitBackground from '@/components/ui/CircuitBackground';
import WhatsAppButton from '@/components/ui/WhatsAppButton';

// Seções abaixo do fold — carregadas sob demanda (reduz bundle inicial)
const ServicesSection     = dynamic(() => import('@/components/sections/ServicesSection'));
const AboutSection        = dynamic(() => import('@/components/sections/AboutSection'));
const PortfolioSection    = dynamic(() => import('@/components/sections/PortfolioSection'));
const TestimonialsSection = dynamic(() => import('@/components/sections/TestimonialsSection'));
const ProcessSection      = dynamic(() => import('@/components/sections/ProcessSection'));
const PricingSection      = dynamic(() => import('@/components/sections/PricingSection'));
const FAQSection          = dynamic(() => import('@/components/sections/FAQSection'));
const ContactSection      = dynamic(() => import('@/components/sections/ContactSection'));

export default function Home() {
  return (
    <>
      <CircuitBackground />
      <CursorGlow />
      <Header />
      <main style={{ position: 'relative', zIndex: 1 }}>
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <PortfolioSection />
        <TestimonialsSection />
        <ProcessSection />
        <PricingSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
