import { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { ArrowUpRightIcon, CloseIcon } from './Icons';
import './Experience.css';

export function Experience() {
  const {
    canEdit,
    editMode,
    setEditMode,
    internships,
    addInternship,
    updateInternship,
    removeInternship,
  } = usePortfolio();

  const [openId, setOpenId] = useState(internships[0]?.id || null);
  const [manageOpen, setManageOpen] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState({
    role: '',
    company: '',
    period: '',
    summary: '',
    highlights: '',
  });
  const [newIntern, setNewIntern] = useState({
    role: '',
    company: '',
    period: '',
    summary: '',
    highlights: '',
  });

  const showControls = canEdit && (editMode || manageOpen);

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const handleStartEdit = (item) => {
    setEditingId(item.id);
    setOpenId(item.id);
    setDraft({
      role: item.role,
      company: item.company,
      period: item.period,
      summary: item.summary,
      highlights: item.highlights.join('\n'),
    });
  };

  const handleSaveEdit = (event, id) => {
    event.preventDefault();
    updateInternship(id, draft);
    setEditingId(null);
  };

  const handleAdd = (event) => {
    event.preventDefault();
    const createdIndex = addInternship(newIntern);
    if (createdIndex) {
      setNewIntern({
        role: '',
        company: '',
        period: '',
        summary: '',
        highlights: '',
      });
      setShowAddForm(false);
    }
  };

  return (
    <section
      id="experience"
      className="section experience"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <div className="experience__header reveal">
          <div>
            <p className="eyebrow">Experience</p>
            <h2 id="experience-heading" className="section-heading">
              <span className="accent-word">Internship</span> TO
              <br />
              TURN SKILLS INTO
              <br />
              REAL EXPERIENCE
            </h2>
          </div>

          <div className="experience__meta">
            <p className="experience__meta-summary">
              Hands-on industry training and practical software development
              experience — click any numbered row to expand full details and
              responsibilities.
            </p>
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
                {showControls ? 'Done Managing' : '+ Add / Manage Internships'}
              </button>
            )}
          </div>
        </div>

        {/* Add New Internship Form */}
        {showControls && (
          <div className="exp-add-panel">
            {showAddForm ? (
              <form className="proj-add-form" onSubmit={handleAdd}>
                <h3 className="proj-add-form__title">Add Internship</h3>
                <div className="proj-add-form__grid">
                  <input
                    type="text"
                    className="skill-add-form__input"
                    placeholder="Role (e.g. Software Developer Intern) *"
                    value={newIntern.role}
                    onChange={(e) =>
                      setNewIntern((prev) => ({ ...prev, role: e.target.value }))
                    }
                    required
                  />
                  <input
                    type="text"
                    className="skill-add-form__input"
                    placeholder="Company *"
                    value={newIntern.company}
                    onChange={(e) =>
                      setNewIntern((prev) => ({
                        ...prev,
                        company: e.target.value,
                      }))
                    }
                    required
                  />
                  <input
                    type="text"
                    className="skill-add-form__input"
                    placeholder="Period (e.g. Jun 2026 – Aug 2026)"
                    value={newIntern.period}
                    onChange={(e) =>
                      setNewIntern((prev) => ({
                        ...prev,
                        period: e.target.value,
                      }))
                    }
                  />
                </div>
                <textarea
                  rows={2}
                  className="proj-add-form__textarea"
                  placeholder="Short summary of your internship"
                  value={newIntern.summary}
                  onChange={(e) =>
                    setNewIntern((prev) => ({
                      ...prev,
                      summary: e.target.value,
                    }))
                  }
                />
                <textarea
                  rows={4}
                  className="proj-add-form__textarea"
                  placeholder="Key highlights (one bullet point per line)"
                  value={newIntern.highlights}
                  onChange={(e) =>
                    setNewIntern((prev) => ({
                      ...prev,
                      highlights: e.target.value,
                    }))
                  }
                />
                <div className="new-cat-form__actions">
                  <button type="submit" className="btn btn--orange">
                    Save Internship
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
                + Add New Internship
              </button>
            )}
          </div>
        )}

        {/* Crisp oversized-numeral expandable internship rows */}
        <div className="exp-rows" role="region" aria-label="Internship history">
          {internships.map((item, i) => {
            const isOpen = openId === item.id;
            const isEditing = editingId === item.id;
            const panelId = `exp-panel-${item.id}`;
            const triggerId = `exp-trigger-${item.id}`;

            return (
              <article
                key={item.id}
                className={`exp-row reveal reveal--visible ${
                  isOpen ? 'exp-row--open' : ''
                }`}
                style={{ '--reveal-delay': `${i * 50}ms` }}
              >
                <div className="exp-row__head">
                  <button
                    id={triggerId}
                    type="button"
                    className="exp-row__trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id)}
                  >
                    <span className="exp-row__num" aria-hidden="true">
                      {item.index}
                    </span>

                    <span className="exp-row__title-wrap">
                      <span className="exp-row__title">{item.role}</span>
                      <span className="exp-row__meta-line">
                        <span className="exp-row__company">{item.company}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{item.period}</span>
                      </span>
                    </span>

                    <span className="exp-row__arrow" aria-hidden="true">
                      <ArrowUpRightIcon size={20} />
                    </span>
                  </button>

                  {showControls && (
                    <div className="exp-row__ctrl-group">
                      <button
                        type="button"
                        className="exp-row__edit-btn"
                        onClick={() =>
                          isEditing
                            ? setEditingId(null)
                            : handleStartEdit(item)
                        }
                      >
                        {isEditing ? 'Cancel' : 'Edit'}
                      </button>
                      {internships.length > 1 && (
                        <button
                          type="button"
                          className="skill-row__remove-cat"
                          aria-label={`Remove ${item.role} at ${item.company}`}
                          onClick={() => removeInternship(item.id)}
                        >
                          <CloseIcon size={15} />
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className="exp-row__collapse"
                >
                  <div className="exp-row__content">
                    <div className="exp-row__inner">
                      {isEditing ? (
                        <form
                          className="exp-edit-form"
                          onSubmit={(e) => handleSaveEdit(e, item.id)}
                        >
                          <div className="proj-add-form__grid">
                            <input
                              type="text"
                              className="skill-add-form__input"
                              placeholder="Role"
                              value={draft.role}
                              onChange={(e) =>
                                setDraft((prev) => ({
                                  ...prev,
                                  role: e.target.value,
                                }))
                              }
                              required
                            />
                            <input
                              type="text"
                              className="skill-add-form__input"
                              placeholder="Company"
                              value={draft.company}
                              onChange={(e) =>
                                setDraft((prev) => ({
                                  ...prev,
                                  company: e.target.value,
                                }))
                              }
                              required
                            />
                            <input
                              type="text"
                              className="skill-add-form__input"
                              placeholder="Period"
                              value={draft.period}
                              onChange={(e) =>
                                setDraft((prev) => ({
                                  ...prev,
                                  period: e.target.value,
                                }))
                              }
                            />
                          </div>
                          <textarea
                            rows={2}
                            className="proj-add-form__textarea"
                            placeholder="Summary"
                            value={draft.summary}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                summary: e.target.value,
                              }))
                            }
                          />
                          <textarea
                            rows={4}
                            className="proj-add-form__textarea"
                            placeholder="Highlights (one per line)"
                            value={draft.highlights}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                highlights: e.target.value,
                              }))
                            }
                          />
                          <div className="new-cat-form__actions">
                            <button type="submit" className="btn btn--orange">
                              Save Changes
                            </button>
                            <button
                              type="button"
                              className="btn btn--outline-dark"
                              onClick={() => setEditingId(null)}
                            >
                              Cancel
                            </button>
                          </div>
                        </form>
                      ) : (
                        <>
                          <p className="exp-row__detail">{item.summary}</p>
                          {item.highlights.length > 0 && (
                            <ul className="exp-row__bullets">
                              {item.highlights.map((point, idx) => (
                                <li
                                  key={`${item.id}-pt-${idx}`}
                                  className="exp-row__bullet"
                                >
                                  {point}
                                </li>
                              ))}
                            </ul>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
