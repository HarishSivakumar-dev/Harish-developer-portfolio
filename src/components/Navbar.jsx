import React, { useEffect, useState } from 'react';
import { FileText } from '@phosphor-icons/react';
import { PROFILE_META } from '../data/portfolioContent';
import { scrollToSectionId } from '../utils/smoothScroll';
import './Navbar.css';

const NAV_ITEMS = [
  { id: 'about', label: 'Profile' },
  { id: 'stack', label: 'Stack' },
  { id: 'projects', label: 'Systems' },
  { id: 'experience', label: 'Timeline' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection, onOpenResume }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToSectionId(id);
  };

  return (
    <header className="pill-nav-shell no-print">
      <nav className="pill-nav" aria-label="Primary">
        <a
          href="#hero"
          className="pill-nav__brand"
          onClick={(e) => handleLinkClick(e, 'hero')}
          aria-current={activeSection === 'hero' ? 'location' : undefined}
        >
          <span className="pill-nav__brand-dot" aria-hidden="true" />
          <span className="button-sm pill-nav__brand-text">{PROFILE_META.brand}</span>
        </a>

        <ul className="pill-nav__links">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`pill-nav__link title-4 ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => handleLinkClick(e, item.id)}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="pill-nav__actions">
          <button
            type="button"
            className="pill-nav__resume button-sm"
            onClick={() => {
              setMenuOpen(false);
              onOpenResume();
            }}
          >
            <FileText size={16} weight="regular" aria-hidden="true" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            className={`pill-nav__toggle ${menuOpen ? 'is-open' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="pill-nav__line pill-nav__line--top" aria-hidden="true" />
            <span className="pill-nav__line pill-nav__line--bottom" aria-hidden="true" />
          </button>
        </div>
      </nav>

      <div
        id="mobile-nav-drawer"
        className={`pill-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="pill-drawer__inner">
          <span className="caption-4 pill-drawer__eyebrow">System Navigation</span>
          <ul className="pill-drawer__list">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <li
                  key={item.id}
                  className="pill-drawer__item"
                  style={{ '--stagger-ms': `${Math.min(idx * 60, 360)}ms` }}
                >
                  <a
                    href={`#${item.id}`}
                    className={`pill-drawer__link heading-4 ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    tabIndex={menuOpen ? 0 : -1}
                  >
                    <span className="caption-4 pill-drawer__idx">0{idx + 1}</span>
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="pill-drawer__foot">
            <button
              type="button"
              className="swarm-btn swarm-btn--primary button-md"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => {
                setMenuOpen(false);
                onOpenResume();
              }}
            >
              <FileText size={16} weight="regular" aria-hidden="true" />
              <span>Open Printable Resume</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
