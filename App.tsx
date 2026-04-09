import React, { useEffect, useState } from 'react';
import { SlideSection } from './components/SlideSection';
import { Navigation } from './components/Navigation';
import { 
  HeroSlide, 
  ProblemSlide, 
  SolutionSlide, 
  FlowSlide, 
  TechSlide, 
  ImpactSlide, 
  TeamSlide 
} from './components/slides';
import { NavItem } from './types';

const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Vision' },
  { id: 'problem', label: 'Problem' },
  { id: 'solution', label: 'Solution' },
  { id: 'demo', label: 'How It Works' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'impact', label: 'Impact' },
  { id: 'team', label: 'Team' },
];

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    // Initialize AOS (Animate On Scroll)
    if (window.AOS) {
      window.AOS.init({
        once: false,
        mirror: true, 
        duration: 700,
        easing: "ease-out",
        // Removed container property to default to window scroll
      });
    }

    // Setup Intersection Observer for Navigation
    const options = {
      root: null, // Default to viewport
      rootMargin: '0px',
      threshold: 0.5 // Trigger when 50% of section is visible
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
          // Refresh AOS on slide change to ensure animations trigger correctly
          if(window.AOS) window.AOS.refresh();
        }
      });
    }, options);

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative w-full bg-nevn-dark text-slate-200">
      
      {/* Fixed Navigation Dots */}
      <Navigation items={NAV_ITEMS} activeId={activeSection} />

      {/* Main Scroll Container */}
      <main className="w-full">
        <SlideSection id="hero">
          <HeroSlide />
        </SlideSection>

        <SlideSection id="problem">
          <ProblemSlide />
        </SlideSection>

        <SlideSection id="solution">
          <SolutionSlide />
        </SlideSection>

        <SlideSection id="demo">
          <FlowSlide />
        </SlideSection>

        <SlideSection id="architecture">
          <TechSlide />
        </SlideSection>

        <SlideSection id="impact">
          <ImpactSlide />
        </SlideSection>

        <SlideSection id="team">
          <TeamSlide />
        </SlideSection>
      </main>
    </div>
  );
};

export default App;