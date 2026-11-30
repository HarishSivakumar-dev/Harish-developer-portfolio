import React, { useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, PaperPlaneTilt } from '@phosphor-icons/react';
import { API_BASE_URL } from '../config';
import { PROFILE_META } from '../data/portfolioContent';
import { useSectionSwarm } from '../swarm/useSectionSwarm';
import './ContactSection.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection({ onOpenResume }) {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useSectionSwarm('contact', sectionRef, {
    durationSec: 7.6,
    seed: 11,
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_META.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError('Clipboard access was denied. Copy harishss.2k07@gmail.com manually.');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Enter your name so I know who is reaching out.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Enter an email address where I can reply.';
    } else if (!EMAIL_PATTERN.test(formData.email.trim())) {
      nextErrors.email = 'Enter a valid email format such as name@domain.com.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Include at least 10 characters describing your inquiry.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateForm();
    if (Object.keys(validation).length > 0) {
      setFieldErrors(validation);
      return;
    }

    setLoading(true);
    setSubmitted(false);
    setError(null);
    setFieldErrors({});

    try {
      const response = await fetch(`${API_BASE_URL}/api/email/send`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitted(false), 6000);
      } else {
        const errText = await response.text().catch(() => '');
        setError(errText || `Delivery failed with server status ${response.status}. Try direct email.`);
      }
    } catch {
      setError(`Delivery failed because ${API_BASE_URL} did not respond. Use direct email below.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      data-surface="dark"
      className="canvas-section contact-section"
      aria-labelledby="contact-heading"
    >
      <div className="canvas-container">
        <div className="section-header-stack">
          <span
            className="caption-3 accent-secondary"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="0"
          >
            06 // Start a Conversation
          </span>
          <h2
            id="contact-heading"
            className="heading-2"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="1"
          >
            Ready to build reliable backend infrastructure
          </h2>
          <p
            className="body-3"
            data-swarm-node
            data-swarm-kind="type"
            data-swarm-order="2"
          >
            Reach out for Backend Engineering internships, Platform roles, or Spring Boot freelance engagements. Replies typically arrive within 24 hours.
          </p>
        </div>

        <div className="contact-grid">
          <div
            className="contact-direct-card"
            data-swarm-node
            data-swarm-kind="frame"
            data-swarm-order="3"
          >
            <div className="contact-detail-block">
              <span className="caption-4">Direct Email</span>
              <span className="title-2">{PROFILE_META.email}</span>
              <button
                type="button"
                className="swarm-btn button-sm"
                onClick={handleCopyEmail}
              >
                {copied ? <Check size={16} weight="regular" aria-hidden="true" /> : <Copy size={16} weight="regular" aria-hidden="true" />}
                <span>{copied ? 'Email copied to clipboard' : 'Copy email address'}</span>
              </button>
            </div>

            <div className="contact-detail-block">
              <span className="caption-4">Location and Phone</span>
              <span className="body-2">{PROFILE_META.location}</span>
              <span className="caption-2">{PROFILE_META.phone}</span>
            </div>

            <div className="contact-links-grid">
              <a
                href={PROFILE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="swarm-btn button-sm"
              >
                <span>GitHub</span>
                <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
              </a>
              <a
                href={PROFILE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="swarm-btn button-sm"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
              </a>
              <button type="button" className="swarm-btn button-sm" onClick={onOpenResume}>
                <FileText size={14} weight="regular" aria-hidden="true" />
                <span>Resume</span>
              </button>
            </div>
          </div>

          <form
            className="contact-form-card"
            data-swarm-node
            data-swarm-kind="drag"
            data-swarm-order="4"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="contact-form-field">
              <label htmlFor="contact-name" className="caption-3">
                Your name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Priya Nair"
                aria-invalid={Boolean(fieldErrors.name)}
              />
              {fieldErrors.name && (
                <span className="contact-field-error caption-2">{fieldErrors.name}</span>
              )}
            </div>

            <div className="contact-form-field">
              <label htmlFor="contact-email" className="caption-3">
                Email address
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="priya@company.com"
                aria-invalid={Boolean(fieldErrors.email)}
              />
              {fieldErrors.email && (
                <span className="contact-field-error caption-2">{fieldErrors.email}</span>
              )}
            </div>

            <div className="contact-form-field">
              <label htmlFor="contact-message" className="caption-3">
                Project or role details
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Share your engineering timeline, team context, or role details."
                aria-invalid={Boolean(fieldErrors.message)}
              />
              {fieldErrors.message && (
                <span className="contact-field-error caption-2">{fieldErrors.message}</span>
              )}
            </div>

            {error && (
              <div className="contact-banner contact-banner--error body-6" role="alert">
                {error}
              </div>
            )}

            {submitted && (
              <div className="contact-banner contact-banner--ok body-6" role="status">
                Message delivered to Harish. Expect a reply soon.
              </div>
            )}

            <button
              type="submit"
              className="swarm-btn swarm-btn--primary button-md"
              disabled={loading}
            >
              <PaperPlaneTilt size={16} weight="regular" aria-hidden="true" />
              <span>{loading ? 'Sending message...' : 'Send direct message'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
