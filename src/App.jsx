import React, { useState } from 'react';
import CustomLoader from './components/CustomLoader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import IdentityStrip from './components/IdentityStrip';
import About from './components/About';
import SkillsUniverse from './components/SkillsUniverse';
import ProjectExperience from './components/ProjectExperience';
import DevelopmentJourney from './components/DevelopmentJourney';
import CurrentlyExploring from './components/CurrentlyExploring';
import ProblemSolving from './components/ProblemSolving';
import BeyondCode from './components/BeyondCode';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const handleLoaderComplete = () => {
    setIsLoading(false);
  };

  const handleOpenResume = () => {
    setIsResumeOpen(true);
  };

  const handleCloseResume = () => {
    setIsResumeOpen(false);
  };

  return (
    <>
      {/* Noise Texture layer globally */}
      <div className="noise-overlay" aria-hidden="true" />
      
      {/* Cinematic Custom Loader */}
      <CustomLoader onComplete={handleLoaderComplete} />
      
      {!isLoading && (
        <>
          {/* Custom Cursor Pointer for Desktop */}
          <CustomCursor />

          {/* Navigation Bar */}
          <Navbar />

          {/* Main Portfolio Sections */}
          <main>
            <Hero onOpenResume={handleOpenResume} />
            <IdentityStrip />
            <About />
            <SkillsUniverse />
            <ProjectExperience />
            <DevelopmentJourney />
            <CurrentlyExploring />
            <ProblemSolving />
            <BeyondCode />
            <Contact />
          </main>

          {/* Footer Component */}
          <Footer />

          {/* Configurable Resume Modal dialog */}
          <ResumeModal isOpen={isResumeOpen} onClose={handleCloseResume} />
        </>
      )}
    </>
  );
}

export default App;
