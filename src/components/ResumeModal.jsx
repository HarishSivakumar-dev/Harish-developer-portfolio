import React, { useEffect } from 'react';
import { Printer, X } from '@phosphor-icons/react';
import {
  CERTIFICATIONS_LIST,
  EXPERIENCE_TIMELINE,
  PROFILE_META,
  PROJECTS_DATA,
  TECHNICAL_ARSENAL,
} from '../data/portfolioContent';
import './ResumeModal.css';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="resume-modal-backdrop"
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label="Printable Resume"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="resume-modal-sheet">
        <div className="resume-modal-bar no-print">
          <span className="mono-meta mono-meta--accent">DOCUMENT // HARISH_S_S_CV</span>
          <div className="resume-modal-bar__actions">
            <button type="button" className="swarm-btn swarm-btn--primary" onClick={() => window.print()}>
              <Printer size={14} aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button type="button" className="swarm-btn" onClick={onClose} aria-label="Close resume">
              <X size={14} aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>
        </div>

        <div className="resume-modal-doc">
          <header className="resume-modal-head">
            <div>
              <h1>{PROFILE_META.fullName}</h1>
              <p className="mono-meta mono-meta--accent">{PROFILE_META.roleTitle}</p>
            </div>
            <div className="resume-modal-meta">
              <span>{PROFILE_META.email}</span>
              <span>{PROFILE_META.phone}</span>
              <span>{PROFILE_META.location}</span>
              <span>github.com/HarishSivakumar-dev</span>
            </div>
          </header>

          <section className="resume-modal-sec">
            <h2>Summary</h2>
            <p>{PROFILE_META.heroSummary}</p>
          </section>

          <section className="resume-modal-sec">
            <h2>Implemented Systems</h2>
            {PROJECTS_DATA.filter((p) => p.status === 'Implemented').map((proj) => (
              <div key={proj.id} className="resume-modal-item">
                <div className="resume-modal-row">
                  <strong>{proj.name} — {proj.subtitle}</strong>
                  <span>{proj.period}</span>
                </div>
                <p>{proj.description}</p>
                <p className="resume-modal-stack">Stack: {proj.stack.join(' · ')}</p>
              </div>
            ))}
          </section>

          <section className="resume-modal-sec">
            <h2>Technical Arsenal</h2>
            {TECHNICAL_ARSENAL.map((cluster) => (
              <div key={cluster.id} className="resume-modal-cap">
                <strong>{cluster.label}: </strong>
                <span>{cluster.items.map((i) => i.name).join(', ')}</span>
              </div>
            ))}
          </section>

          <section className="resume-modal-sec">
            <h2>Experience, Awards &amp; Education</h2>
            {EXPERIENCE_TIMELINE.map((item) => (
              <div key={item.commit} className="resume-modal-item">
                <div className="resume-modal-row">
                  <strong>{item.title}</strong>
                  <span>{item.period}</span>
                </div>
                <div className="resume-modal-org">{item.org}</div>
                <p>{item.summary}</p>
              </div>
            ))}
          </section>

          <section className="resume-modal-sec">
            <h2>Certifications</h2>
            <p>
              {CERTIFICATIONS_LIST.map((c) => `${c.title} (${c.issuer})`).join(' · ')}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

