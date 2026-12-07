import { useState, useCallback } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSlider } from './components/HeroSlider';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { ContactQuoteSection } from './components/ContactQuoteSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedQuoteService, setSelectedQuoteService] = useState<string>('');

  const scrollToSection = useCallback((selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleSelectServiceForQuote = useCallback(
    (serviceTitle: string) => {
      setSelectedQuoteService(serviceTitle);
      scrollToSection('#contact');
    },
    [scrollToSection]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8F8F6] text-[#111827]">
        <Navbar onQuoteClick={() => scrollToSection('#contact')} />

        <main className="flex-1">
          <HeroSlider onPrimaryAction={scrollToSection} />
          <AboutSection onQuoteClick={() => scrollToSection('#contact')} />
          <ServicesSection onSelectServiceForQuote={handleSelectServiceForQuote} />
          <ProjectsSection />
          <WhyChooseSection onQuoteClick={() => scrollToSection('#contact')} />
          <ContactQuoteSection preselectedService={selectedQuoteService} />
        </main>

        <Footer onSelectService={handleSelectServiceForQuote} />
      </div>
    </MotionConfig>
  );
}
