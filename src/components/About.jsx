import { useRef } from 'react';
import { PROFILE } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import { compressImageFile } from '../utils/imageUtils';
import './About.css';

export function About() {
  const {
    editMode,
    aboutPortrait,
    portraitBW,
    updatePortrait,
    showToast,
    stats,
  } = usePortfolio();

  const fileInputRef = useRef(null);

  const handleAboutPhotoUpload = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, {
        maxWidth: 700,
        maxHeight: 900,
        quality: 0.85,
        preserveAlpha: true,
      });
      updatePortrait('about', dataUrl);
    } catch (err) {
      showToast(err.message || 'Could not load image.', 'error');
    }
  };

  return (
    <section
      id="about"
      className="section about"
      aria-labelledby="about-heading"
    >
      <div className="container">
        {/* Heading + Overlapping Framed Orange Portrait */}
        <div className="about__hero-grid">
          <div className="about__heading-wrap reveal">
            <p className="eyebrow">About Me</p>
            <h2 id="about-heading" className="about__heading">
              <span className="about__line">
                TURNING <span className="accent-word">IDEAS</span>
              </span>
              <span className="about__line">
                INTO <span className="accent-word">WORKING</span>
              </span>
              <span className="about__line about__line--overlap">
                SOFTWARE
              </span>
            </h2>
          </div>

          <figure
            className="about__photo-frame reveal reveal--right"
            style={{ '--reveal-delay': '120ms' }}
          >
            <div className="about__photo-bg">
              <img
                src={aboutPortrait}
                alt={`${PROFILE.brandName} framed portrait`}
                className={`about__photo ${
                  portraitBW ? 'about__photo--bw' : 'about__photo--color'
                }`}
                loading="lazy"
                decoding="async"
              />
            </div>
            <span className="about__photo-echo" aria-hidden="true">
              WARE
            </span>

            {editMode && (
              <div className="about__photo-edit">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="sr-only-input"
                  onChange={handleAboutPhotoUpload}
                />
                <button
                  type="button"
                  className="photo-edit-btn"
                  onClick={() => fileInputRef.current?.click()}
                >
                  Change Photo
                </button>
              </div>
            )}
          </figure>
        </div>

        {/* Lower Split: Bio + Numbered Stat Rows */}
        <div className="about__lower">
          <div className="about__bio reveal">
            <p className="about__bio-text">{PROFILE.aboutBio}</p>
            <p className="about__bio-meta">
              {PROFILE.location}
              <span aria-hidden="true"> · </span>
              B.E. Computer Science Engineering (2023–2027)
            </p>
          </div>

          <div
            className="about__stats reveal"
            style={{ '--reveal-delay': '140ms' }}
            role="list"
            aria-label="Portfolio highlights"
          >
            {stats.map((stat) => (
              <div key={stat.index} className="about__stat-row" role="listitem">
                <span className="about__stat-label">{stat.label}</span>
                <span className="about__stat-value">{stat.value}</span>
                <span className="about__stat-index">{stat.index}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
