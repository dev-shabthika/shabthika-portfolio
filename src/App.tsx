import { useEffect, useState } from 'react';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import CustomCursor from './components/CustomCursor';
import ExperienceSection from './components/ExperienceSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import JourneySection from './components/JourneySection';
import Navbar from './components/Navbar';
import ProjectsSection from './components/ProjectsSection';
import ScrollControls from './components/ScrollControls';
import SkillsSection from './components/SkillsSection';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setEntered(true);
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      className={`min-h-screen bg-[#65483E] text-[#FAF9FB] dark:bg-[#261B17] dark:text-[#F5F4F7] transition-opacity duration-300 ${
        entered ? 'opacity-100' : 'opacity-95'
      }`}
    >
      <CustomCursor />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <HeroSection theme={theme} onToggleTheme={toggleTheme} />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <JourneySection />
        <ContactSection />
      </main>

      <Footer />
      <ScrollControls theme={theme} onToggleTheme={toggleTheme} />
    </div>
  );
}
