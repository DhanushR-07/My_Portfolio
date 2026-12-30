import { useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import {
  isPlaceholderSocialUrl,
  usePortfolio,
} from '../context/PortfolioContext';
import { compressImageFile } from '../utils/imageUtils';
import {
  ArrowRightIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from './Icons';
import './Hero.css';

export function Hero() {
  const {
    editMode,
    heroPortrait,
    portraitBW,
    setPortraitBW,
    updatePortrait,
    resetPortraits,
    socials,
    resumeUrl,
    resumeFileName,
    updateResumeFile,
    updateResumeLink,
    resetResume,
    showToast,
    stats,
  } = usePortfolio();

  const fileInputRef = useRef(null);
  const resumeInputRef = useRef(null);
  const [showResumeLinkForm, setShowResumeLinkForm] = useState(false);
  const [resumeLinkDraft, setResumeLinkDraft] = useState('');

  const isExternalResume =
    /^https?:\/\//i.test(resumeUrl) && !resumeUrl.startsWith('data:');

  const handlePhotoUpload = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, {
        maxWidth: 900,
        maxHeight: 1100,
        quality: 0.85,
        preserveAlpha: true,
      });
      updatePortrait('both', dataUrl);
    } catch (err) {
      showToast(err.message || 'Could not load image.', 'error');
    }
  };

  const handleResumeUpload = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    updateResumeFile(file);
  };

  const handleSaveResumeLink = (event) => {
    event.preventDefault();
    if (updateResumeLink(resumeLinkDraft, resumeFileName)) {
      setResumeLinkDraft('');
      setShowResumeLinkForm(false);
    }
  };

  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero__glow" aria-hidden="true" />

      <div className="hero__inner container">
        {/* Left Column */}
        <div className="hero__left">
          <div className="hero__intro hero-animate-1">
            <p className="hero__greeting">{PROFILE.heroGreeting}</p>
            <p className="hero__name">{PROFILE.brandName}</p>
            <h1 className="hero__role">{PROFILE.heroRole}</h1>
            <p className="hero__tagline">
              {PROFILE.heroTaglineLeft}. {PROFILE.heroTaglineRight}
            </p>
          </div>

          <div className="hero__socials hero-animate-2" aria-label="Social links">
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-btn"
              aria-label="GitHub profile"
              title={
                isPlaceholderSocialUrl(socials.github)
                  ? 'GitHub (click Edit Links in Contact section to update)'
                  : socials.github
              }
            >
              <GitHubIcon size={17} />
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-btn"
              aria-label="LinkedIn profile"
              title={
                isPlaceholderSocialUrl(socials.linkedin)
                  ? 'LinkedIn (click Edit Links in Contact section to update)'
                  : socials.linkedin
              }
            >
              <LinkedInIcon size={17} />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hero__social-btn"
              aria-label="Email Dhanush"
              title={PROFILE.email}
            >
              <MailIcon size={17} />
            </a>
          </div>

          <div className="hero__actions hero-animate-2">
            <a href="#projects" className="hero__pill hero__pill--orange">
              <span className="hero__pill-badge" aria-hidden="true">
                <ArrowRightIcon size={15} />
              </span>
              <span className="hero__pill-label">See My Work</span>
            </a>

            <a
              href={resumeUrl}
              {...(isExternalResume
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : { download: resumeFileName })}
              className="hero__pill hero__pill--outline"
              title={`Download ${resumeFileName}`}
            >
              <span
                className="hero__pill-badge hero__pill-badge--dark"
                aria-hidden="true"
              >
                <DownloadIcon size={14} />
              </span>
              <span className="hero__pill-label">Download Resume</span>
            </a>
          </div>

          {/* Resume changing panel (shown when Edit Portfolio mode is ON) */}
          {editMode && (
            <div className="resume-edit-panel">
              <div className="resume-edit-panel__head">
                <span className="resume-edit-panel__label">
                  Active Resume: <strong>{resumeFileName}</strong>
                </span>
              </div>

              <div className="resume-edit-panel__actions">
                <input
                  ref={resumeInputRef}
                  type="file"
                  accept="application/pdf,.pdf"
                  className="sr-only-input"
                  onChange={handleResumeUpload}
                />
                <button
                  type="button"
                  className="photo-edit-btn"
                  onClick={() => resumeInputRef.current?.click()}
                >
                  Upload New PDF
                </button>
                <button
                  type="button"
                  className="photo-edit-btn photo-edit-btn--ghost"
                  onClick={() => setShowResumeLinkForm((prev) => !prev)}
                >
                  {showResumeLinkForm ? 'Hide Link' : 'Use PDF / Drive Link'}
                </button>
                {resumeUrl !== PROFILE.resumeUrl && (
                  <button
                    type="button"
                    className="photo-edit-btn photo-edit-btn--ghost"
                    onClick={resetResume}
                  >
                    Reset Resume
                  </button>
                )}
              </div>

              {showResumeLinkForm && (
                <form
                  className="resume-link-form"
                  onSubmit={handleSaveResumeLink}
                >
                  <input
                    type="text"
                    className="skill-add-form__input"
                    placeholder="Paste Google Drive or PDF URL (https://...)"
                    value={resumeLinkDraft}
                    onChange={(e) => setResumeLinkDraft(e.target.value)}
                  />
                  <button type="submit" className="skill-add-form__btn">
                    Save Link
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Live stat card */}
          <div
            className="hero__stats hero-animate-3"
            role="list"
            aria-label="Portfolio highlights"
          >
            {stats.map((stat) => (
              <div key={stat.index} className="hero__stat" role="listitem">
                <span className="hero__stat-value">{stat.value}</span>
                <span className="hero__stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Subtle dark circular backdrop + portrait */}
        <div className="hero__right hero-animate-2">
          <div className="hero__circle-stage">
            <div className="hero__circle" aria-hidden="true" />
            <img
              src={heroPortrait}
              alt={`${PROFILE.brandName} portrait`}
              className={`hero__portrait ${
                portraitBW ? 'hero__portrait--bw' : 'hero__portrait--color'
              }`}
              decoding="async"
            />

            {editMode && (
              <div className="photo-edit-overlay">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="sr-only-input"
                  onChange={handlePhotoUpload}
                />
                <button
                  type="button"
                  className="photo-edit-btn"
                  onClick={() => fileInputRef.current?.click()}
                >
                  Change Photo
                </button>
                <button
                  type="button"
                  className="photo-edit-btn photo-edit-btn--ghost"
                  onClick={() => setPortraitBW((prev) => !prev)}
                >
                  {portraitBW ? 'Show Color' : 'Show B&W'}
                </button>
                <button
                  type="button"
                  className="photo-edit-btn photo-edit-btn--ghost"
                  onClick={resetPortraits}
                >
                  Reset
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
