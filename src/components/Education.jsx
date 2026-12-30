import { useRef, useState } from 'react';
import { EDUCATION } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import { compressImageFile } from '../utils/imageUtils';
import { CloseIcon } from './Icons';
import './Education.css';

export function Education() {
  const {
    canEdit,
    editMode,
    setEditMode,
    certifications,
    updateCertImage,
    removeCertImage,
    addCertification,
    removeCertification,
    setLightbox,
    showToast,
  } = usePortfolio();

  const [manageOpen, setManageOpen] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCert, setNewCert] = useState({
    title: '',
    issuer: '',
    tag: '',
    image: '',
  });
  const certInputsRef = useRef({});
  const newCertFileRef = useRef(null);

  const showControls = canEdit && (editMode || manageOpen);

  const handleCertImageUpload = async (certIndex, event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, {
        maxWidth: 1100,
        maxHeight: 850,
        quality: 0.82,
        preserveAlpha: false,
      });
      updateCertImage(certIndex, dataUrl);
    } catch (err) {
      showToast(err.message || 'Could not upload certificate.', 'error');
    }
  };

  const handleNewCertImage = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, {
        maxWidth: 1100,
        maxHeight: 850,
        quality: 0.82,
        preserveAlpha: false,
      });
      setNewCert((prev) => ({ ...prev, image: dataUrl }));
    } catch (err) {
      showToast(err.message || 'Could not load certificate.', 'error');
    }
  };

  const handleAddCert = (event) => {
    event.preventDefault();
    if (addCertification(newCert)) {
      setNewCert({ title: '', issuer: '', tag: '', image: '' });
      setShowAddForm(false);
    }
  };

  return (
    <section
      id="education"
      className="section education"
      aria-labelledby="education-heading"
    >
      <div className="container">
        {/* Top bar echoing the reference "Industry Sectors Served | 40 | 04" */}
        <div className="education__top-bar reveal">
          <span className="education__top-label">
            Credentials &amp; Certifications
          </span>
          <span className="education__top-count">
            {String(certifications.length).padStart(2, '0')}
          </span>
          <div className="education__top-right">
            {canEdit && (
              <button
                type="button"
                className={`skills__manage-btn ${
                  showControls ? 'skills__manage-btn--active' : ''
                }`}
                onClick={() => {
                  if (editMode) {
                    setEditMode(false);
                    setManageOpen(false);
                  } else {
                    setManageOpen((prev) => !prev);
                  }
                }}
              >
                {showControls ? 'Done Managing' : '+ Add Certificates'}
              </button>
            )}
          </div>
        </div>

        {/* Add Certification Form */}
        {showControls && (
          <div className="cert-add-panel">
            {showAddForm ? (
              <form className="proj-add-form" onSubmit={handleAddCert}>
                <h3 className="proj-add-form__title">Add Certification</h3>
                <div className="proj-add-form__grid">
                  <input
                    type="text"
                    className="skill-add-form__input"
                    placeholder="Certificate title *"
                    value={newCert.title}
                    onChange={(e) =>
                      setNewCert((prev) => ({ ...prev, title: e.target.value }))
                    }
                    required
                  />
                  <input
                    type="text"
                    className="skill-add-form__input"
                    placeholder="Issuer (e.g. AWS, Coursera) *"
                    value={newCert.issuer}
                    onChange={(e) =>
                      setNewCert((prev) => ({
                        ...prev,
                        issuer: e.target.value,
                      }))
                    }
                    required
                  />
                  <input
                    type="text"
                    className="skill-add-form__input"
                    placeholder="Badge tag (e.g. CLOUD & AI)"
                    value={newCert.tag}
                    onChange={(e) =>
                      setNewCert((prev) => ({ ...prev, tag: e.target.value }))
                    }
                  />
                  <div className="proj-upload-inline">
                    <input
                      ref={newCertFileRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="sr-only-input"
                      onChange={handleNewCertImage}
                    />
                    <button
                      type="button"
                      className="btn btn--outline-dark"
                      onClick={() => newCertFileRef.current?.click()}
                    >
                      {newCert.image
                        ? 'Change Selected Image'
                        : 'Upload Certificate Image'}
                    </button>
                  </div>
                </div>
                <div className="new-cat-form__actions">
                  <button type="submit" className="btn btn--orange">
                    Save Certificate
                  </button>
                  <button
                    type="button"
                    className="btn btn--outline-dark"
                    onClick={() => setShowAddForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <button
                type="button"
                className="btn btn--outline-dark"
                onClick={() => setShowAddForm(true)}
              >
                + Add New Certification
              </button>
            )}
          </div>
        )}

        {/* Tilted white-bordered Polaroid certification cards */}
        <div
          className="cert-polaroids reveal"
          role="list"
          aria-label="Certifications"
        >
          {certifications.map((cert) => (
            <article
              key={`${cert.index}-${cert.title}`}
              role="listitem"
              className="polaroid reveal reveal--visible"
              style={{ '--tilt': cert.tilt }}
            >
              <div className="polaroid__frame">
                {cert.image ? (
                  <button
                    type="button"
                    className="polaroid__photo-btn"
                    onClick={() =>
                      setLightbox({
                        src: cert.image,
                        title: cert.title,
                        subtitle: cert.issuer,
                      })
                    }
                    aria-label={`View ${cert.title} certificate`}
                  >
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate from ${cert.issuer}`}
                      className="polaroid__photo"
                    />
                  </button>
                ) : (
                  <div className="polaroid__art">
                    <span className="polaroid__tag">{cert.tag}</span>
                    <span className="polaroid__num">{cert.index}</span>
                    <div className="polaroid__seal" aria-hidden="true">
                      <span>CERTIFIED</span>
                    </div>
                  </div>
                )}

                <div className="polaroid__caption">
                  <h3 className="polaroid__title">{cert.title}</h3>
                  <p className="polaroid__issuer">{cert.issuer}</p>
                </div>

                {showControls && (
                  <div className="polaroid__controls">
                    <input
                      ref={(el) => {
                        certInputsRef.current[cert.index] = el;
                      }}
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="sr-only-input"
                      onChange={(e) => handleCertImageUpload(cert.index, e)}
                    />
                    <button
                      type="button"
                      className="polaroid__ctrl-btn"
                      onClick={() => certInputsRef.current[cert.index]?.click()}
                    >
                      {cert.image ? 'Change Img' : 'Upload Img'}
                    </button>
                    {cert.image && (
                      <button
                        type="button"
                        className="polaroid__ctrl-btn polaroid__ctrl-btn--ghost"
                        onClick={() => removeCertImage(cert.index)}
                      >
                        Clear Img
                      </button>
                    )}
                    {certifications.length > 1 && (
                      <button
                        type="button"
                        className="polaroid__ctrl-remove"
                        aria-label={`Remove ${cert.title}`}
                        onClick={() => removeCertification(cert.index)}
                      >
                        <CloseIcon size={12} />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Education Heading + Numbered Stat-Style Editorial Rows */}
        <div className="education__block">
          <div className="education__header reveal">
            <p className="eyebrow">Academic Background</p>
            <h2 id="education-heading" className="section-heading">
              EDUCATION &amp;{' '}
              <span className="accent-word">CERTIFICATIONS</span>
            </h2>
          </div>

          <div
            className="edu-stat-rows reveal"
            role="list"
            aria-label="Education history"
          >
            {EDUCATION.map((edu) => (
              <article key={edu.index} className="edu-stat-row" role="listitem">
                <div className="edu-stat-row__left">
                  <h3 className="edu-stat-row__degree">{edu.degree}</h3>
                  <p className="edu-stat-row__meta">
                    {edu.institution} · {edu.period}
                  </p>
                </div>
                <span className="edu-stat-row__score">{edu.score}</span>
                <span className="edu-stat-row__index">{edu.index}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
