import React, { useEffect, useState } from 'react';
import { ArrowUp } from '@phosphor-icons/react';
import { PROFILE_META } from './data/portfolioContent';
import { ScrollTrigger, initSmoothScroll, scrollToSectionId } from './utils/smoothScroll';
import SwarmOverlay from './swarm/SwarmOverlay';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ArsenalSection from './components/ArsenalSection';
import TaglineRevealSection from './components/TaglineRevealSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import ResumeModal from './components/ResumeModal';
import Chatbot from './components/Chatbot';
import MusicDock from './components/MusicDock';
import './App.css';

const SECTION_IDS = ['hero', 'about', 'stack', 'projects', 'experience', 'faq', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const cleanupLenis = initSmoothScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0,
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 280);

    return () => {
      clearTimeout(refreshTimer);
      observer.disconnect();
      cleanupLenis();
    };
  }, []);

  return (
    <div className="swarm-app">
      <a href="#main-canvas" className="skip-to-content button-sm">
        Skip to content
      </a>

      <SwarmOverlay />
      <CustomCursor />

      <Navbar activeSection={activeSection} onOpenResume={() => setResumeOpen(true)} />

      <main id="main-canvas">
        <HeroSection />
        <AboutSection />
        <ArsenalSection />
        <TaglineRevealSection />
        <ProjectsSection />
        <ExperienceSection />
        <FaqSection />
        <ContactSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      <footer className="swarm-footer no-print">
        <div className="canvas-container swarm-footer__inner">
          <div className="swarm-footer__brand">
            <a
              href="#hero"
              className="button-sm swarm-footer__logo"
              onClick={(e) => {
                e.preventDefault();
                scrollToSectionId('hero');
              }}
            >
              {PROFILE_META.brand}
            </a>
            <span className="caption-4">© 2026 {PROFILE_META.fullName}</span>
          </div>

          <div className="swarm-footer__links">
            <a href={PROFILE_META.githubUrl} target="_blank" rel="noopener noreferrer" className="caption-2 swarm-footer__link">
              GitHub
            </a>
            <a href={PROFILE_META.linkedinUrl} target="_blank" rel="noopener noreferrer" className="caption-2 swarm-footer__link">
              LinkedIn
            </a>
            <a href={`mailto:${PROFILE_META.email}`} className="caption-2 swarm-footer__link">
              Email
            </a>
            <a
              href="#faq"
              className="caption-2 swarm-footer__link"
              onClick={(e) => {
                e.preventDefault();
                scrollToSectionId('faq');
              }}
            >
              FAQ
            </a>
          </div>

          <button
            type="button"
            className="swarm-btn button-sm"
            onClick={() => scrollToSectionId('hero')}
            aria-label="Scroll back to top"
          >
            <span>Top</span>
            <ArrowUp size={14} weight="regular" aria-hidden="true" />
          </button>
        </div>
      </footer>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

      <MusicDock />
      <Chatbot />
    </div>
  );
}
