import { useState } from 'react';
import AmbientBackground from './components/AmbientBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import PresentationsSection from './components/PresentationsSection';
import HighlightsCarousel from './components/HighlightsCarousel';
import ProfilesSection from './components/ProfilesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="relative isolate min-h-screen text-white">
      <AmbientBackground />
      <div className="relative z-10">
        <Navbar onOpenResume={() => setResumeOpen(true)} />
        <main>
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <AboutSection />
          <ProjectsSection />
          <PresentationsSection />
          <HighlightsCarousel />
          <ProfilesSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
