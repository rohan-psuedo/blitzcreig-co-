import { AnimatedNavFramer } from '@/components/ui/animated-nav-framer';
import { HeroSection } from '@/components/HeroSection';
import { WhyFindSection } from '@/components/WhyFindSection';
import { LifestyleGallery } from '@/components/LifestyleGallery';
import { RealEstateRewired } from '@/components/RealEstateRewired';
import { AgentCTASection } from '@/components/AgentCTASection';
import { TestimonialSlider } from '@/components/TestimonialSlider';
import { ServicesSection } from '@/components/ServicesSection';
import { SupportServices } from '@/components/SupportServices';
import { BlogResources } from '@/components/BlogResources';
import { Footer } from '@/components/Footer';
import { SiteBackground } from '@/components/SiteBackground';

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* Persistent particle background — activates after heroComplete */}
      <SiteBackground />

      <AnimatedNavFramer />
      <HeroSection />
      <WhyFindSection />
      <LifestyleGallery />
      <RealEstateRewired />
      <AgentCTASection />
      <TestimonialSlider />
      <ServicesSection />
      <SupportServices />
      <BlogResources />
      <Footer />
    </main>
  );
}
