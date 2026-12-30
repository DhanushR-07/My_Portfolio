import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  CERTIFICATIONS as DEFAULT_CERTIFICATIONS,
  EXPERIENCE as DEFAULT_EXPERIENCE,
  EXPERIENCE_ROWS,
  PROFILE as DEFAULT_PROFILE,
  PROJECTS as DEFAULT_PROJECTS,
  SKILLS as DEFAULT_SKILLS,
  SOFT_SKILLS as DEFAULT_SOFT_SKILLS,
} from '../data/portfolioData';

const STORAGE_KEY = 'dhanush_portfolio_store_v1';
const OWNER_SESSION_KEY = 'dhanush_portfolio_owner_unlocked';

const PortfolioContext = createContext(null);

function detectInitialCanEdit() {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  // Always show edit controls when running locally during development
  if (host === 'localhost' || host === '127.0.0.1') {
    return true;
  }
  const params = new URLSearchParams(window.location.search);
  if (params.get('owner') === '1' || params.get('edit') === '1') {
    window.sessionStorage.setItem(OWNER_SESSION_KEY, '1');
    // Clean query string from the address bar so it stays discreet
    const cleanUrl = `${window.location.pathname}${window.location.hash}`;
    window.history.replaceState({}, '', cleanUrl);
    return true;
  }
  return window.sessionStorage.getItem(OWNER_SESSION_KEY) === '1';
}

function loadSavedState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

function padIndex(num) {
  return String(num).padStart(2, '0');
}

export function normalizeExternalUrl(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^mailto:/i.test(trimmed)) return trimmed;
  return `https://${trimmed.replace(/^\/+/, '')}`;
}

export function isPlaceholderSocialUrl(url) {
  if (!url) return true;
  if (/YOUR-GITHUB-USERNAME|YOUR-LINKEDIN-USERNAME/i.test(url)) return true;
  try {
    const parsed = new URL(normalizeExternalUrl(url));
    return (
      (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') ||
      parsed.hostname === 'localhost' ||
      parsed.hostname === '127.0.0.1'
    );
  } catch {
    return true;
  }
}

function normalizeSkills(list) {
  return list.map((item, idx) => ({
    ...item,
    index: padIndex(idx + 1),
    items: Array.isArray(item.items) ? item.items : [],
  }));
}

function normalizeCerts(list) {
  const tilts = ['-3.5deg', '2.5deg', '-2deg', '3deg', '-2.5deg', '2deg'];
  return list.map((item, idx) => ({
    ...item,
    index: padIndex(idx + 1),
    tilt: item.tilt || tilts[idx % tilts.length],
  }));
}

function normalizeProjects(list) {
  return list.map((item, idx) => ({
    ...item,
    index: padIndex(idx + 1),
    tech: Array.isArray(item.tech) ? item.tech : [],
  }));
}

function normalizeInternships(list) {
  return list.map((item, idx) => ({
    ...item,
    id: item.id || `intern-${idx + 1}-${String(item.company || 'exp').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    index: padIndex(idx + 1),
    highlights: Array.isArray(item.highlights) ? item.highlights : [],
  }));
}

export function PortfolioProvider({ children }) {
  const savedRef = useRef(undefined);
  if (savedRef.current === undefined) {
    savedRef.current = loadSavedState();
  }
  const saved = savedRef.current;

  const [canEdit, setCanEdit] = useState(detectInitialCanEdit);
  const [editMode, setEditMode] = useState(false);
  const [toast, setToast] = useState(null);
  const [lightbox, setLightbox] = useState(null); // { src, title, subtitle }
  const toastTimerRef = useRef(null);

  const lockOwnerTools = useCallback(() => {
    window.sessionStorage.removeItem(OWNER_SESSION_KEY);
    setEditMode(false);
    setCanEdit(false);
  }, []);

  // Secret keyboard shortcut (Ctrl+Shift+E or Cmd+Shift+E) to unlock/hide owner tools
  useEffect(() => {
    const handleShortcut = (event) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.shiftKey &&
        event.key.toLowerCase() === 'e'
      ) {
        event.preventDefault();
        setCanEdit((prev) => {
          const next = !prev;
          if (next) {
            window.sessionStorage.setItem(OWNER_SESSION_KEY, '1');
          } else {
            window.sessionStorage.removeItem(OWNER_SESSION_KEY);
            setEditMode(false);
          }
          return next;
        });
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const [heroPortrait, setHeroPortrait] = useState(
    saved?.heroPortrait || DEFAULT_PROFILE.heroPortrait
  );
  const [aboutPortrait, setAboutPortrait] = useState(
    saved?.aboutPortrait || DEFAULT_PROFILE.aboutPortrait
  );
  const [portraitBW, setPortraitBW] = useState(
    typeof saved?.portraitBW === 'boolean' ? saved.portraitBW : true
  );

  const [socials, setSocials] = useState(() => ({
    github:
      saved?.socials?.github && !isPlaceholderSocialUrl(saved.socials.github)
        ? normalizeExternalUrl(saved.socials.github)
        : DEFAULT_PROFILE.socials.github.url,
    linkedin:
      saved?.socials?.linkedin &&
      !isPlaceholderSocialUrl(saved.socials.linkedin)
        ? normalizeExternalUrl(saved.socials.linkedin)
        : DEFAULT_PROFILE.socials.linkedin.url,
  }));

  const [resumeUrl, setResumeUrl] = useState(
    saved?.resumeUrl || DEFAULT_PROFILE.resumeUrl
  );
  const [resumeFileName, setResumeFileName] = useState(
    saved?.resumeFileName || DEFAULT_PROFILE.resumeFileName
  );

  const [skills, setSkills] = useState(() =>
    Array.isArray(saved?.skills) && saved.skills.length > 0
      ? normalizeSkills(saved.skills)
      : normalizeSkills(DEFAULT_SKILLS)
  );

  const [softSkills, setSoftSkills] = useState(() =>
    Array.isArray(saved?.softSkills) ? saved.softSkills : DEFAULT_SOFT_SKILLS
  );

  const [projects, setProjects] = useState(() =>
    Array.isArray(saved?.projects) && saved.projects.length > 0
      ? normalizeProjects(
          saved.projects.map((p) => {
            const match = DEFAULT_PROJECTS.find((dp) => dp.id === p.id);
            return {
              ...match,
              ...p,
              repoUrl:
                p.repoUrl && !isPlaceholderSocialUrl(p.repoUrl)
                  ? normalizeExternalUrl(p.repoUrl)
                  : match?.repoUrl || DEFAULT_PROFILE.socials.github.url,
              image: p.image || match?.image || DEFAULT_PROJECTS[0].image,
            };
          })
        )
      : normalizeProjects(DEFAULT_PROJECTS)
  );

  const [certifications, setCertifications] = useState(() =>
    Array.isArray(saved?.certifications) && saved.certifications.length > 0
      ? normalizeCerts(
          saved.certifications.map((c) => {
            const match = DEFAULT_CERTIFICATIONS.find(
              (dc) =>
                dc.issuer?.toLowerCase() === c.issuer?.toLowerCase() ||
                dc.title?.toLowerCase() === c.title?.toLowerCase()
            );
            return {
              ...c,
              image: c.image || match?.image,
            };
          })
        )
      : normalizeCerts(DEFAULT_CERTIFICATIONS)
  );

  const [internships, setInternships] = useState(() =>
    Array.isArray(saved?.internships) && saved.internships.length > 0
      ? normalizeInternships(saved.internships)
      : normalizeInternships(DEFAULT_EXPERIENCE)
  );

  const showToast = useCallback((message, type = 'success') => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ message, type });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Persist changes safely to localStorage
  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    try {
      const payload = {
        heroPortrait:
          heroPortrait === DEFAULT_PROFILE.heroPortrait ? null : heroPortrait,
        aboutPortrait:
          aboutPortrait === DEFAULT_PROFILE.aboutPortrait ? null : aboutPortrait,
        portraitBW,
        socials,
        resumeUrl:
          resumeUrl === DEFAULT_PROFILE.resumeUrl ? null : resumeUrl,
        resumeFileName:
          resumeFileName === DEFAULT_PROFILE.resumeFileName
            ? null
            : resumeFileName,
        skills,
        softSkills,
        projects: projects.map((p) => {
          const match = DEFAULT_PROJECTS.find((dp) => dp.id === p.id);
          return {
            ...p,
            image: match && p.image === match.image ? null : p.image,
          };
        }),
        internships,
        certifications: certifications.map((c) => {
          const match = DEFAULT_CERTIFICATIONS.find(
            (dc) =>
              dc.issuer?.toLowerCase() === c.issuer?.toLowerCase() ||
              dc.title?.toLowerCase() === c.title?.toLowerCase()
          );
          return {
            ...c,
            image: match && c.image === match.image ? null : c.image,
          };
        }),
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      showToast(
        'Browser storage is full. Try smaller images or click Export JSON.',
        'error'
      );
    }
  }, [
    heroPortrait,
    aboutPortrait,
    portraitBW,
    socials,
    resumeUrl,
    resumeFileName,
    skills,
    softSkills,
    projects,
    internships,
    certifications,
    showToast,
  ]);

  // Portrait actions
  const updatePortrait = useCallback(
    (target, dataUrl) => {
      if (target === 'hero') {
        setHeroPortrait(dataUrl);
        showToast('Hero photo updated.');
      } else if (target === 'about') {
        setAboutPortrait(dataUrl);
        showToast('About photo updated.');
      } else {
        setHeroPortrait(dataUrl);
        setAboutPortrait(dataUrl);
        showToast('Portrait photo updated in Hero & About.');
      }
    },
    [socials.github, showToast]
  );

  const resetPortraits = useCallback(() => {
    setHeroPortrait(DEFAULT_PROFILE.heroPortrait);
    setAboutPortrait(DEFAULT_PROFILE.aboutPortrait);
    setPortraitBW(true);
    showToast('Portrait reset to default.');
  }, [showToast]);

  // Resume actions (PDF upload saved locally or external URL like Google Drive)
  const updateResumeFile = useCallback(
    (file) => {
      if (!file) return;
      const isPdf =
        file.type === 'application/pdf' ||
        file.name.toLowerCase().endsWith('.pdf');
      if (!isPdf) {
        showToast('Please select a valid PDF file (.pdf).', 'error');
        return;
      }
      if (file.size > 3.5 * 1024 * 1024) {
        showToast(
          'PDF is larger than 3.5 MB. Use a Google Drive link instead.',
          'error'
        );
        return;
      }

      const reader = new FileReader();
      reader.onerror = () =>
        showToast('Failed to read the selected PDF file.', 'error');
      reader.onload = () => {
        const result = String(reader.result || '');
        if (!result.startsWith('data:application/pdf')) {
          showToast('Invalid PDF data.', 'error');
          return;
        }
        setResumeUrl(result);
        setResumeFileName(file.name || DEFAULT_PROFILE.resumeFileName);
        showToast(`Resume updated to "${file.name}".`);
      };
      reader.readAsDataURL(file);
    },
    [showToast]
  );

  const updateResumeLink = useCallback(
    (rawUrl, customName) => {
      const normalized = normalizeExternalUrl(rawUrl);
      if (!normalized) {
        showToast('Please enter a valid resume URL.', 'error');
        return false;
      }
      try {
        const parsed = new URL(normalized);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          showToast('Resume link must start with https://', 'error');
          return false;
        }
      } catch {
        showToast('Please enter a valid resume URL.', 'error');
        return false;
      }
      setResumeUrl(normalized);
      setResumeFileName(customName?.trim() || DEFAULT_PROFILE.resumeFileName);
      showToast('Resume link updated.');
      return true;
    },
    [showToast]
  );

  const resetResume = useCallback(() => {
    setResumeUrl(DEFAULT_PROFILE.resumeUrl);
    setResumeFileName(DEFAULT_PROFILE.resumeFileName);
    showToast('Resume reset to default PDF.');
  }, [showToast]);

  // Skill actions
  const addSkillToCategory = useCallback(
    (categoryIndex, skillName) => {
      const trimmed = skillName.trim();
      if (!trimmed) {
        showToast('Please enter a skill name.', 'error');
        return false;
      }

      const target = skills.find((cat) => cat.index === categoryIndex);
      if (!target) {
        showToast('Skill category not found.', 'error');
        return false;
      }

      const exists = target.items.some(
        (item) => item.toLowerCase() === trimmed.toLowerCase()
      );
      if (exists) {
        showToast(`"${trimmed}" is already in ${target.title}.`, 'error');
        return false;
      }

      setSkills((prev) =>
        prev.map((cat) =>
          cat.index === categoryIndex
            ? { ...cat, items: [...cat.items, trimmed] }
            : cat
        )
      );
      showToast(`Added "${trimmed}" to ${target.title}.`);
      return true;
    },
    [skills, showToast]
  );

  const removeSkillFromCategory = useCallback(
    (categoryIndex, skillName) => {
      setSkills((prev) =>
        prev.map((cat) =>
          cat.index === categoryIndex
            ? { ...cat, items: cat.items.filter((item) => item !== skillName) }
            : cat
        )
      );
      showToast(`Removed "${skillName}".`);
    },
    [socials.github, showToast]
  );

  const addSkillCategory = useCallback(
    ({ title, summary, items }) => {
      const cleanTitle = title.trim();
      if (!cleanTitle) {
        showToast('Please enter a category title.', 'error');
        return null;
      }

      const parsedItems = (Array.isArray(items)
        ? items
        : String(items || '').split(',')
      )
        .map((s) => s.trim())
        .filter(Boolean);

      const newIndex = padIndex(skills.length + 1);
      setSkills((prev) =>
        normalizeSkills([
          ...prev,
          {
            index: newIndex,
            title: cleanTitle,
            summary:
              summary?.trim() ||
              `Core technologies and tools used under ${cleanTitle}.`,
            items: parsedItems,
          },
        ])
      );

      showToast(`Added category "${cleanTitle}".`);
      return newIndex;
    },
    [skills.length, showToast]
  );

  const removeSkillCategory = useCallback(
    (categoryIndex) => {
      if (skills.length <= 1) {
        showToast('Keep at least one skill category.', 'error');
        return;
      }
      setSkills((prev) =>
        normalizeSkills(prev.filter((cat) => cat.index !== categoryIndex))
      );
      showToast('Skill category removed.');
    },
    [skills.length, showToast]
  );

  const addSoftSkill = useCallback(
    (name) => {
      const trimmed = name.trim();
      if (!trimmed) {
        showToast('Please enter a soft skill.', 'error');
        return false;
      }
      if (softSkills.some((s) => s.toLowerCase() === trimmed.toLowerCase())) {
        showToast(`"${trimmed}" is already listed.`, 'error');
        return false;
      }
      setSoftSkills((prev) => [...prev, trimmed]);
      showToast(`Added soft skill "${trimmed}".`);
      return true;
    },
    [softSkills, showToast]
  );

  const removeSoftSkill = useCallback(
    (name) => {
      setSoftSkills((prev) => prev.filter((s) => s !== name));
      showToast(`Removed soft skill "${name}".`);
    },
    [socials.github, showToast]
  );

  // Project actions
  const updateProjectImage = useCallback(
    (projectId, dataUrl) => {
      setProjects((prev) =>
        prev.map((p) =>
          p.id === projectId
            ? { ...p, image: dataUrl, isPlaceholderImage: false }
            : p
        )
      );
      showToast('Project screenshot updated.');
    },
    [socials.github, showToast]
  );

  const resetProjectImage = useCallback(
    (projectId) => {
      const match = DEFAULT_PROJECTS.find((dp) => dp.id === projectId);
      if (!match) return;
      setProjects((prev) =>
        prev.map((p) =>
          p.id === projectId
            ? { ...p, image: match.image, isPlaceholderImage: true }
            : p
        )
      );
      showToast('Screenshot reset to preview mockup.');
    },
    [socials.github, showToast]
  );

  const updateSocials = useCallback(
    ({ github, linkedin }) => {
      const nextGithub = normalizeExternalUrl(github);
      const nextLinkedin = normalizeExternalUrl(linkedin);

      const validateUrl = (url, label) => {
        if (!url) return null;
        try {
          const parsed = new URL(url);
          if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
            return `${label} must start with https://`;
          }
          return null;
        } catch {
          return `Please enter a valid ${label} URL.`;
        }
      };

      const ghErr = validateUrl(nextGithub, 'GitHub');
      if (ghErr) {
        showToast(ghErr, 'error');
        return false;
      }
      const liErr = validateUrl(nextLinkedin, 'LinkedIn');
      if (liErr) {
        showToast(liErr, 'error');
        return false;
      }

      setSocials((prev) => ({
        github: nextGithub || prev.github,
        linkedin: nextLinkedin || prev.linkedin,
      }));
      showToast('LinkedIn & GitHub URLs updated across the portfolio.');
      return true;
    },
    [socials.github, showToast]
  );

  const updateProjectLinks = useCallback(
    (projectId, { repoUrl, liveUrl }) => {
      const nextRepo = normalizeExternalUrl(repoUrl);
      const nextLive = normalizeExternalUrl(liveUrl);

      setProjects((prev) =>
        prev.map((p) =>
          p.id === projectId
            ? {
                ...p,
                repoUrl: nextRepo || p.repoUrl,
                liveUrl: nextLive,
              }
            : p
        )
      );
      showToast('Project links saved.');
    },
    [socials.github, showToast]
  );

  const addProject = useCallback(
    ({ title, category, description, tech, repoUrl, liveUrl, image }) => {
      const cleanTitle = title.trim();
      if (!cleanTitle) {
        showToast('Please enter a project title.', 'error');
        return false;
      }
      const parsedTech = String(tech || '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
      const id = `${cleanTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')}-${Date.now()}`;

      setProjects((prev) =>
        normalizeProjects([
          ...prev,
          {
            id,
            category: category?.trim() || 'Software Project',
            title: cleanTitle,
            description:
              description?.trim() || 'Project details added from portfolio.',
            tech: parsedTech,
            image: image || DEFAULT_PROJECTS[0].image,
            imageAlt: `${cleanTitle} screenshot`,
            isPlaceholderImage: !image,
            repoUrl: normalizeExternalUrl(repoUrl) || socials.github,
            liveUrl: normalizeExternalUrl(liveUrl),
          },
        ])
      );
      showToast(`Added project "${cleanTitle}".`);
      return true;
    },
    [socials.github, showToast]
  );

  const removeProject = useCallback(
    (projectId) => {
      if (projects.length <= 1) {
        showToast('Keep at least one project.', 'error');
        return;
      }
      setProjects((prev) =>
        normalizeProjects(prev.filter((p) => p.id !== projectId))
      );
      showToast('Project removed.');
    },
    [projects.length, showToast]
  );

  // Certification actions
  const updateCertImage = useCallback(
    (certIndex, dataUrl) => {
      setCertifications((prev) =>
        prev.map((c) => (c.index === certIndex ? { ...c, image: dataUrl } : c))
      );
      showToast('Certificate image uploaded.');
    },
    [socials.github, showToast]
  );

  const removeCertImage = useCallback(
    (certIndex) => {
      setCertifications((prev) =>
        prev.map((c) =>
          c.index === certIndex ? { ...c, image: undefined } : c
        )
      );
      showToast('Certificate image removed.');
    },
    [socials.github, showToast]
  );

  const addCertification = useCallback(
    ({ title, issuer, tag, image }) => {
      const cleanTitle = title.trim();
      const cleanIssuer = issuer.trim();
      if (!cleanTitle || !cleanIssuer) {
        showToast('Enter both certificate title and issuer.', 'error');
        return false;
      }
      setCertifications((prev) =>
        normalizeCerts([
          ...prev,
          {
            title: cleanTitle,
            issuer: cleanIssuer,
            tag: tag?.trim().toUpperCase() || 'CERTIFICATION',
            image: image || undefined,
          },
        ])
      );
      showToast(`Added certificate "${cleanTitle}".`);
      return true;
    },
    [socials.github, showToast]
  );

  const removeCertification = useCallback(
    (certIndex) => {
      if (certifications.length <= 1) {
        showToast('Keep at least one certification.', 'error');
        return;
      }
      setCertifications((prev) =>
        normalizeCerts(prev.filter((c) => c.index !== certIndex))
      );
      showToast('Certification removed.');
    },
    [certifications.length, showToast]
  );

  // Internship actions
  const addInternship = useCallback(
    ({ role, company, period, summary, highlights }) => {
      const cleanRole = role?.trim();
      const cleanCompany = company?.trim();
      if (!cleanRole || !cleanCompany) {
        showToast('Enter both role and company name.', 'error');
        return null;
      }
      const parsedHighlights = (Array.isArray(highlights)
        ? highlights
        : String(highlights || '').split('\n')
      )
        .map((line) => line.replace(/^[-•*]\s*/, '').trim())
        .filter(Boolean);

      const newIndex = padIndex(internships.length + 1);
      setInternships((prev) =>
        normalizeInternships([
          ...prev,
          {
            id: `intern-${Date.now()}`,
            role: cleanRole,
            company: cleanCompany,
            period: period?.trim() || 'Date not specified',
            summary:
              summary?.trim() ||
              `Completed internship as ${cleanRole} at ${cleanCompany}.`,
            highlights: parsedHighlights,
          },
        ])
      );
      showToast(`Added internship at "${cleanCompany}".`);
      return newIndex;
    },
    [internships.length, showToast]
  );

  const updateInternship = useCallback(
    (id, patch) => {
      setInternships((prev) =>
        normalizeInternships(
          prev.map((item) => {
            if (item.id !== id) return item;
            const parsedHighlights =
              patch.highlights === undefined
                ? item.highlights
                : (Array.isArray(patch.highlights)
                    ? patch.highlights
                    : String(patch.highlights).split('\n')
                  )
                    .map((line) => line.replace(/^[-•*]\s*/, '').trim())
                    .filter(Boolean);
            return {
              ...item,
              role: patch.role?.trim() || item.role,
              company: patch.company?.trim() || item.company,
              period: patch.period?.trim() ?? item.period,
              summary: patch.summary?.trim() ?? item.summary,
              highlights: parsedHighlights,
            };
          })
        )
      );
      showToast('Internship updated.');
    },
    [showToast]
  );

  const removeInternship = useCallback(
    (id) => {
      if (internships.length <= 1) {
        showToast('Keep at least one internship entry.', 'error');
        return;
      }
      setInternships((prev) =>
        normalizeInternships(prev.filter((item) => item.id !== id))
      );
      showToast('Internship removed.');
    },
    [internships.length, showToast]
  );

  const resetAll = useCallback(() => {
    window.localStorage.removeItem(STORAGE_KEY);
    setHeroPortrait(DEFAULT_PROFILE.heroPortrait);
    setAboutPortrait(DEFAULT_PROFILE.aboutPortrait);
    setPortraitBW(true);
    setSocials({
      github: DEFAULT_PROFILE.socials.github.url,
      linkedin: DEFAULT_PROFILE.socials.linkedin.url,
    });
    setResumeUrl(DEFAULT_PROFILE.resumeUrl);
    setResumeFileName(DEFAULT_PROFILE.resumeFileName);
    setSkills(normalizeSkills(DEFAULT_SKILLS));
    setSoftSkills(DEFAULT_SOFT_SKILLS);
    setProjects(normalizeProjects(DEFAULT_PROJECTS));
    setInternships(normalizeInternships(DEFAULT_EXPERIENCE));
    setCertifications(normalizeCerts(DEFAULT_CERTIFICATIONS));
    showToast('Portfolio reset to original defaults.');
  }, [showToast]);

  const exportJson = useCallback(() => {
    const data = {
      profile: {
        ...DEFAULT_PROFILE,
        socials: {
          github: { label: 'GitHub', url: socials.github },
          linkedin: { label: 'LinkedIn', url: socials.linkedin },
        },
        resumeUrl: resumeUrl.startsWith('data:')
          ? '[custom-uploaded-pdf]'
          : resumeUrl,
        resumeFileName,
        heroPortrait:
          heroPortrait === DEFAULT_PROFILE.heroPortrait
            ? 'src/assets/dhanush-hero.png'
            : '[custom-uploaded-image]',
        aboutPortrait:
          aboutPortrait === DEFAULT_PROFILE.aboutPortrait
            ? 'src/assets/dhanush-about.png'
            : '[custom-uploaded-image]',
        portraitBW,
      },
      skills,
      softSkills,
      projects: projects.map(({ image, ...rest }) => ({
        ...rest,
        hasCustomImage: Boolean(image?.startsWith('data:')),
      })),
      internships,
      certifications: certifications.map(({ image, ...rest }) => ({
        ...rest,
        hasCustomImage: Boolean(image?.startsWith('data:')),
      })),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'portfolio-data.json';
    link.click();
    URL.revokeObjectURL(url);
    showToast('Exported portfolio-data.json.');
  }, [
    heroPortrait,
    aboutPortrait,
    portraitBW,
    socials,
    resumeUrl,
    resumeFileName,
    skills,
    softSkills,
    projects,
    internships,
    certifications,
    showToast,
  ]);

  const stats = useMemo(
    () => [
      {
        index: '01',
        value: String(projects.length),
        label: projects.length === 1 ? 'Featured Project' : 'Featured Projects',
      },
      {
        index: '02',
        value: String(internships.length),
        label: internships.length === 1 ? 'Internship' : 'Internships',
      },
      {
        index: '03',
        value: String(certifications.length),
        label: certifications.length === 1 ? 'Certification' : 'Certifications',
      },
    ],
    [projects.length, internships.length, certifications.length]
  );

  const value = useMemo(
    () => ({
      canEdit,
      lockOwnerTools,
      editMode,
      setEditMode,
      toast,
      showToast,
      lightbox,
      setLightbox,
      heroPortrait,
      aboutPortrait,
      portraitBW,
      setPortraitBW,
      updatePortrait,
      resetPortraits,
      socials,
      updateSocials,
      resumeUrl,
      resumeFileName,
      updateResumeFile,
      updateResumeLink,
      resetResume,
      skills,
      softSkills,
      addSkillToCategory,
      removeSkillFromCategory,
      addSkillCategory,
      removeSkillCategory,
      addSoftSkill,
      removeSoftSkill,
      projects,
      updateProjectImage,
      resetProjectImage,
      updateProjectLinks,
      addProject,
      removeProject,
      internships,
      addInternship,
      updateInternship,
      removeInternship,
      experienceRows: EXPERIENCE_ROWS,
      certifications,
      updateCertImage,
      removeCertImage,
      addCertification,
      removeCertification,
      stats,
      resetAll,
      exportJson,
    }),
    [
      canEdit,
      lockOwnerTools,
      editMode,
      toast,
      showToast,
      lightbox,
      heroPortrait,
      aboutPortrait,
      portraitBW,
      updatePortrait,
      resetPortraits,
      socials,
      updateSocials,
      resumeUrl,
      resumeFileName,
      updateResumeFile,
      updateResumeLink,
      resetResume,
      skills,
      softSkills,
      addSkillToCategory,
      removeSkillFromCategory,
      addSkillCategory,
      removeSkillCategory,
      addSoftSkill,
      removeSoftSkill,
      projects,
      updateProjectImage,
      resetProjectImage,
      updateProjectLinks,
      addProject,
      removeProject,
      internships,
      addInternship,
      updateInternship,
      removeInternship,
      certifications,
      updateCertImage,
      removeCertImage,
      addCertification,
      removeCertification,
      stats,
      resetAll,
      exportJson,
    ]
  );

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside <PortfolioProvider>');
  }
  return ctx;
}
