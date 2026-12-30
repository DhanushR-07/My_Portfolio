import { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { CloseIcon, PlusIcon } from './Icons';
import './Skills.css';

export function Skills() {
  const {
    canEdit,
    editMode,
    setEditMode,
    skills,
    softSkills,
    addSkillToCategory,
    removeSkillFromCategory,
    addSkillCategory,
    removeSkillCategory,
    addSoftSkill,
    removeSoftSkill,
  } = usePortfolio();

  const [openIndex, setOpenIndex] = useState('01');
  const [manageOpen, setManageOpen] = useState(false);
  const [skillInputs, setSkillInputs] = useState({});
  const [softInput, setSoftInput] = useState('');
  const [newCat, setNewCat] = useState({
    title: '',
    summary: '',
    items: '',
  });
  const [showNewCatForm, setShowNewCatForm] = useState(false);

  const showControls = canEdit && (editMode || manageOpen);

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const handleAddSkill = (event, categoryIndex) => {
    event.preventDefault();
    const val = skillInputs[categoryIndex] || '';
    if (addSkillToCategory(categoryIndex, val)) {
      setSkillInputs((prev) => ({ ...prev, [categoryIndex]: '' }));
      setOpenIndex(categoryIndex);
    }
  };

  const handleAddCategory = (event) => {
    event.preventDefault();
    const createdIndex = addSkillCategory(newCat);
    if (createdIndex) {
      setNewCat({ title: '', summary: '', items: '' });
      setShowNewCatForm(false);
      setOpenIndex(createdIndex);
    }
  };

  const handleAddSoftSkill = (event) => {
    event.preventDefault();
    if (addSoftSkill(softInput)) {
      setSoftInput('');
    }
  };

  return (
    <section
      id="skills"
      className="section skills"
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <div className="skills__header reveal">
          <div>
            <p className="eyebrow">Technical Skills</p>
            <h2 id="skills-heading" className="section-heading">
              CORE <span className="accent-word">SKILLS</span>
              <br />
              &amp; STACK
            </h2>
          </div>

          <div className="skills__header-right">
            <p className="skills__intro">
              Select any numbered category to expand the languages, frameworks,
              databases, and tools I work with.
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
                aria-expanded={showControls}
              >
                {showControls ? 'Done Managing Skills' : '+ Add / Manage Skills'}
              </button>
            )}
          </div>
        </div>

        <div className="skills__list" role="region" aria-label="Skill categories">
          {skills.map((skill, i) => {
            const isOpen = openIndex === skill.index;
            const panelId = `skill-panel-${skill.index}`;
            const triggerId = `skill-trigger-${skill.index}`;

            return (
              <div
                key={`${skill.index}-${skill.title}`}
                className={`skill-row reveal reveal--visible ${
                  isOpen ? 'skill-row--open' : ''
                }`}
                style={{ '--reveal-delay': `${i * 40}ms` }}
              >
                <div className="skill-row__head">
                  <button
                    id={triggerId}
                    type="button"
                    className="skill-row__trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(skill.index)}
                  >
                    <span className="skill-row__num">{skill.index}</span>
                    <span className="skill-row__title">{skill.title}</span>
                    <span className="skill-row__icon" aria-hidden="true">
                      <PlusIcon size={22} />
                    </span>
                  </button>

                  {showControls && skills.length > 1 && (
                    <button
                      type="button"
                      className="skill-row__remove-cat"
                      aria-label={`Remove ${skill.title} category`}
                      onClick={() => removeSkillCategory(skill.index)}
                      title={`Remove ${skill.title}`}
                    >
                      <CloseIcon size={15} />
                    </button>
                  )}
                </div>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className="skill-row__collapse"
                >
                  <div className="skill-row__content">
                    <div className="skill-row__inner">
                      <p className="skill-row__summary">{skill.summary}</p>
                      <ul
                        className="skill-row__tags"
                        aria-label={`${skill.title} items`}
                      >
                        {skill.items.map((item) => (
                          <li key={item} className="skill-tag">
                            <span>{item}</span>
                            {showControls && (
                              <button
                                type="button"
                                className="skill-tag__remove"
                                aria-label={`Remove ${item}`}
                                onClick={() =>
                                  removeSkillFromCategory(skill.index, item)
                                }
                              >
                                <CloseIcon size={12} />
                              </button>
                            )}
                          </li>
                        ))}
                      </ul>

                      {showControls && (
                        <form
                          className="skill-add-form"
                          onSubmit={(e) => handleAddSkill(e, skill.index)}
                        >
                          <input
                            type="text"
                            className="skill-add-form__input"
                            placeholder={`Add skill to ${skill.title} (e.g. TypeScript)`}
                            value={skillInputs[skill.index] || ''}
                            onChange={(e) =>
                              setSkillInputs((prev) => ({
                                ...prev,
                                [skill.index]: e.target.value,
                              }))
                            }
                            aria-label={`Add skill to ${skill.title}`}
                          />
                          <button type="submit" className="skill-add-form__btn">
                            + Add
                          </button>
                        </form>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Add New Category panel */}
        {showControls && (
          <div className="skills__new-cat">
            {showNewCatForm ? (
              <form className="new-cat-form" onSubmit={handleAddCategory}>
                <div className="new-cat-form__grid">
                  <input
                    type="text"
                    className="skill-add-form__input"
                    placeholder="Category title (e.g. Cloud & DevOps)"
                    value={newCat.title}
                    onChange={(e) =>
                      setNewCat((prev) => ({ ...prev, title: e.target.value }))
                    }
                    required
                  />
                  <input
                    type="text"
                    className="skill-add-form__input"
                    placeholder="Skills (comma-separated, e.g. AWS, Docker, Linux)"
                    value={newCat.items}
                    onChange={(e) =>
                      setNewCat((prev) => ({ ...prev, items: e.target.value }))
                    }
                  />
                </div>
                <input
                  type="text"
                  className="skill-add-form__input"
                  placeholder="Short description (optional)"
                  value={newCat.summary}
                  onChange={(e) =>
                    setNewCat((prev) => ({ ...prev, summary: e.target.value }))
                  }
                />
                <div className="new-cat-form__actions">
                  <button type="submit" className="btn btn--orange">
                    Save Category
                  </button>
                  <button
                    type="button"
                    className="btn btn--outline-dark"
                    onClick={() => setShowNewCatForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <button
                type="button"
                className="btn btn--outline-dark"
                onClick={() => setShowNewCatForm(true)}
              >
                + Add New Skill Category
              </button>
            )}
          </div>
        )}

        {/* Soft Skills strip */}
        <div className="skills__soft reveal">
          <span className="skills__soft-label">Soft Skills</span>
          <ul className="skills__soft-list">
            {softSkills.map((item) => (
              <li key={item} className="skills__soft-item">
                <span>{item}</span>
                {showControls && (
                  <button
                    type="button"
                    className="skill-tag__remove"
                    aria-label={`Remove soft skill ${item}`}
                    onClick={() => removeSoftSkill(item)}
                  >
                    <CloseIcon size={11} />
                  </button>
                )}
              </li>
            ))}
          </ul>

          {showControls && (
            <form className="skill-add-form skill-add-form--soft" onSubmit={handleAddSoftSkill}>
              <input
                type="text"
                className="skill-add-form__input"
                placeholder="Add soft skill..."
                value={softInput}
                onChange={(e) => setSoftInput(e.target.value)}
                aria-label="Add soft skill"
              />
              <button type="submit" className="skill-add-form__btn">
                + Add
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
