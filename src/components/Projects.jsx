import { useRef, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { compressImageFile } from '../utils/imageUtils';
import { ArrowRightIcon, ArrowUpRightIcon, CloseIcon, GitHubIcon } from './Icons';
import './Projects.css';

export function Projects() {
  const {
    canEdit,
    editMode,
    setEditMode,
    socials,
    projects,
    updateProjectImage,
    resetProjectImage,
    updateProjectLinks,
    addProject,
    removeProject,
    setLightbox,
    showToast,
  } = usePortfolio();

  const [manageOpen, setManageOpen] = useState(false);
  const [linkDrafts, setLinkDrafts] = useState({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProject, setNewProject] = useState({
    title: '',
    category: '',
    description: '',
    tech: '',
    repoUrl: '',
    liveUrl: '',
    image: '',
  });
  const fileInputsRef = useRef({});
  const newProjFileRef = useRef(null);

  const showControls = canEdit && (editMode || manageOpen);

  const handleScreenshotUpload = async (projectId, event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, {
        maxWidth: 1280,
        maxHeight: 900,
        quality: 0.82,
        preserveAlpha: false,
      });
      updateProjectImage(projectId, dataUrl);
    } catch (err) {
      showToast(err.message || 'Could not upload screenshot.', 'error');
    }
  };

  const handleNewProjectImage = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, {
        maxWidth: 1280,
        maxHeight: 900,
        quality: 0.82,
        preserveAlpha: false,
      });
      setNewProject((prev) => ({ ...prev, image: dataUrl }));
    } catch (err) {
      showToast(err.message || 'Could not load screenshot.', 'error');
    }
  };

  const handleSaveLinks = (project) => {
    const draft = linkDrafts[project.id] || {};
    updateProjectLinks(project.id, {
      repoUrl: draft.repoUrl ?? project.repoUrl,
      liveUrl: draft.liveUrl ?? project.liveUrl,
    });
  };

  const handleAddProject = (event) => {
    event.preventDefault();
    if (addProject(newProject)) {
      setNewProject({
        title: '',
        category: '',
        description: '',
        tech: '',
        repoUrl: '',
        liveUrl: '',
        image: '',
      });
      setShowAddForm(false);
    }
  };

  return (
    <section
      id="projects"
      className="section projects"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        {/* Top 3-up preview strip matching Featured Work reference */}
        <div
          className="projects__strip reveal"
          aria-label="Project quick previews"
        >
          {projects.slice(0, 3).map((project) => (
            <a
              key={`strip-${project.id}`}
              href={`#project-${project.id}`}
              className="projects__strip-card"
            >
              <img
                src={project.image}
                alt={project.imageAlt}
                className="projects__strip-img"
                loading="lazy"
                decoding="async"
              />
              <span className="projects__strip-caption">
                <span className="projects__strip-num">{project.index}</span>
                <span>{project.title}</span>
              </span>
            </a>
          ))}
        </div>

        {/* Asymmetric editorial heading + orange pill CTA */}
        <div className="projects__header reveal">
          <div className="projects__heading-wrap">
            <p className="eyebrow">Featured Work</p>
            <h2 id="projects-heading" className="section-heading">
              SHOWCASING PROJECTS
              <br />
              THAT DEFINE MY{' '}
              <span className="accent-word">APPROACH</span>
            </h2>
          </div>

          <div className="projects__header-side">
            <p className="projects__intro">
              Selected full-stack web applications and machine learning systems
              built with clean architecture, practical user flows, and modern
              tools.
            </p>
            <div className="projects__header-actions">
              <a
                href={socials.github}
                target="_blank"
                rel="noreferrer"
                className="editorial-pill"
                title={socials.github}
              >
                <span className="editorial-pill__badge" aria-hidden="true">
                  <ArrowRightIcon size={14} />
                </span>
                <span>View All Projects</span>
              </a>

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
                  {showControls ? 'Done Managing' : '+ Add Screenshots / Projects'}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Add New Project form */}
        {showControls && (
          <div className="proj-add-panel">
            {showAddForm ? (
              <form className="proj-add-form" onSubmit={handleAddProject}>
                <h3 className="proj-add-form__title">Add New Project</h3>
                <div className="proj-add-form__grid">
                  <input
                    type="text"
                    className="skill-add-form__input"
                    placeholder="Project title *"
                    value={newProject.title}
                    onChange={(e) =>
                      setNewProject((prev) => ({
                        ...prev,
                        title: e.target.value,
                      }))
                    }
                    required
                  />
                  <input
                    type="text"
                    className="skill-add-form__input"
                    placeholder="Category (e.g. Full-Stack · Web App)"
                    value={newProject.category}
                    onChange={(e) =>
                      setNewProject((prev) => ({
                        ...prev,
                        category: e.target.value,
                      }))
                    }
                  />
                  <input
                    type="text"
                    className="skill-add-form__input"
                    placeholder="Tech stack (comma-separated)"
                    value={newProject.tech}
                    onChange={(e) =>
                      setNewProject((prev) => ({
                        ...prev,
                        tech: e.target.value,
                      }))
                    }
                  />
                  <input
                    type="text"
                    className="skill-add-form__input"
                    placeholder="GitHub URL (optional)"
                    value={newProject.repoUrl}
                    onChange={(e) =>
                      setNewProject((prev) => ({
                        ...prev,
                        repoUrl: e.target.value,
                      }))
                    }
                  />
                  <input
                    type="text"
                    className="skill-add-form__input"
                    placeholder="Live Demo URL (optional)"
                    value={newProject.liveUrl}
                    onChange={(e) =>
                      setNewProject((prev) => ({
                        ...prev,
                        liveUrl: e.target.value,
                      }))
                    }
                  />
                  <div className="proj-upload-inline">
                    <input
                      ref={newProjFileRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="sr-only-input"
                      onChange={handleNewProjectImage}
                    />
                    <button
                      type="button"
                      className="btn btn--outline-dark"
                      onClick={() => newProjFileRef.current?.click()}
                    >
                      {newProject.image
                        ? 'Change Selected Screenshot'
                        : 'Upload Screenshot'}
                    </button>
                  </div>
                </div>
                <textarea
                  rows={3}
                  className="proj-add-form__textarea"
                  placeholder="Short project description"
                  value={newProject.description}
                  onChange={(e) =>
                    setNewProject((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                />
                <div className="new-cat-form__actions">
                  <button type="submit" className="btn btn--orange">
                    Save Project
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
                + Add New Project
              </button>
            )}
          </div>
        )}

        {/* Stacked editorial showcase rows */}
        <div className="projects__showcase">
          {projects.map((project, idx) => {
            const draft = linkDrafts[project.id] || {};
            return (
              <article
                key={project.id}
                id={`project-${project.id}`}
                className="proj-row reveal reveal--visible"
                style={{ '--reveal-delay': `${idx * 60}ms` }}
              >
                <div className="proj-row__top">
                  <div className="proj-row__left">
                    <span className="proj-row__category">
                      {project.category}
                    </span>
                    <p className="proj-row__desc">{project.description}</p>
                  </div>

                  <div className="proj-row__right">
                    <h3 className="proj-row__title">
                      <span className="proj-row__index">{project.index}</span>
                      <span>{project.title}</span>
                    </h3>

                    <div className="proj-row__top-btns">
                      <a
                        href={project.liveUrl || project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="proj-row__arrow"
                        aria-label={`Open ${project.title}`}
                        title={
                          project.liveUrl
                            ? `Open ${project.title} live demo`
                            : 'Open repository link'
                        }
                      >
                        <ArrowUpRightIcon size={22} />
                      </a>

                      {showControls && projects.length > 1 && (
                        <button
                          type="button"
                          className="skill-row__remove-cat"
                          aria-label={`Remove ${project.title}`}
                          onClick={() => removeProject(project.id)}
                          title="Remove project"
                        >
                          <CloseIcon size={15} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="proj-row__media">
                  <button
                    type="button"
                    className="proj-row__media-btn"
                    onClick={() =>
                      setLightbox({
                        src: project.image,
                        title: project.title,
                        subtitle: project.category,
                      })
                    }
                    aria-label={`View full screenshot of ${project.title}`}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className={`proj-row__image ${
                        project.isPlaceholderImage
                          ? ''
                          : 'proj-row__image--real'
                      }`}
                      loading="lazy"
                      decoding="async"
                    />
                  </button>

                  {showControls && (
                    <div className="proj-media-controls">
                      <input
                        ref={(el) => {
                          fileInputsRef.current[project.id] = el;
                        }}
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="sr-only-input"
                        onChange={(e) => handleScreenshotUpload(project.id, e)}
                      />
                      <button
                        type="button"
                        className="photo-edit-btn"
                        onClick={() =>
                          fileInputsRef.current[project.id]?.click()
                        }
                      >
                        {project.isPlaceholderImage
                          ? 'Upload Screenshot'
                          : 'Change Screenshot'}
                      </button>
                      {!project.isPlaceholderImage && (
                        <button
                          type="button"
                          className="photo-edit-btn photo-edit-btn--ghost"
                          onClick={() => resetProjectImage(project.id)}
                        >
                          Reset Preview
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {showControls && (
                  <div className="proj-links-editor">
                    <input
                      type="text"
                      className="skill-add-form__input"
                      placeholder="GitHub repository URL"
                      value={draft.repoUrl ?? project.repoUrl}
                      onChange={(e) =>
                        setLinkDrafts((prev) => ({
                          ...prev,
                          [project.id]: {
                            ...prev[project.id],
                            repoUrl: e.target.value,
                          },
                        }))
                      }
                      aria-label={`${project.title} GitHub URL`}
                    />
                    <input
                      type="text"
                      className="skill-add-form__input"
                      placeholder="Live Demo URL (https://...)"
                      value={draft.liveUrl ?? project.liveUrl}
                      onChange={(e) =>
                        setLinkDrafts((prev) => ({
                          ...prev,
                          [project.id]: {
                            ...prev[project.id],
                            liveUrl: e.target.value,
                          },
                        }))
                      }
                      aria-label={`${project.title} Live Demo URL`}
                    />
                    <button
                      type="button"
                      className="skill-add-form__btn"
                      onClick={() => handleSaveLinks(project)}
                    >
                      Save Links
                    </button>
                  </div>
                )}

                <div className="proj-row__footer">
                  <ul className="proj-row__tech" aria-label="Technologies used">
                    {project.tech.map((item) => (
                      <li key={item} className="proj-row__tech-tag">
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="proj-row__actions">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-pill editorial-pill--ghost"
                      title="Open GitHub repository"
                    >
                      <span
                        className="editorial-pill__badge editorial-pill__badge--ghost"
                        aria-hidden="true"
                      >
                        <GitHubIcon size={14} />
                      </span>
                      <span>Source Code</span>
                    </a>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="editorial-pill"
                      >
                        <span
                          className="editorial-pill__badge"
                          aria-hidden="true"
                        >
                          <ArrowRightIcon size={14} />
                        </span>
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <span className="proj-row__placeholder">
                        Live demo link placeholder
                      </span>
                    )}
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
