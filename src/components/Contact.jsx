import { useEffect, useState } from 'react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import {
  isPlaceholderSocialUrl,
  usePortfolio,
} from '../context/PortfolioContext';
import {
  ArrowRightIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
} from './Icons';
import './Contact.css';

const isPlaceholderFormspree = (endpoint) =>
  !endpoint || endpoint.includes('YOUR_FORMSPREE_FORM_ID');

export function Contact() {
  const { canEdit, editMode, setEditMode, socials, updateSocials } =
    usePortfolio();

  const [manageLinks, setManageLinks] = useState(false);
  const [linkDraft, setLinkDraft] = useState({
    github: socials.github,
    linkedin: socials.linkedin,
  });

  useEffect(() => {
    setLinkDraft({
      github: socials.github,
      linkedin: socials.linkedin,
    });
  }, [socials.github, socials.linkedin]);

  const showLinkEditor = canEdit && (editMode || manageLinks);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    _gotcha: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSaveSocials = (event) => {
    event.preventDefault();
    if (updateSocials(linkDraft)) {
      setManageLinks(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message =
        'Please write a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (formData._gotcha) {
      return;
    }

    const useFormspree = !isPlaceholderFormspree(PROFILE.formspreeEndpoint);
    const targetEndpoint = useFormspree
      ? PROFILE.formspreeEndpoint
      : PROFILE.formsubmitEndpoint;

    setStatus('submitting');
    setFeedback('');

    try {
      const payload = useFormspree
        ? {
            name: formData.name.trim(),
            email: formData.email.trim(),
            message: formData.message.trim(),
          }
        : {
            name: formData.name.trim(),
            email: formData.email.trim(),
            message: formData.message.trim(),
            _subject: `Portfolio message from ${formData.name.trim()}`,
            _captcha: 'false',
            _template: 'table',
          };

      const response = await fetch(targetEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => null);
      const isSuccess =
        response.ok &&
        (useFormspree ||
          result?.success === true ||
          result?.success === 'true');

      if (isSuccess) {
        setStatus('success');
        setFeedback(
          'Message sent successfully! Thank you for reaching out — I will get back to you soon.'
        );
        setFormData({ name: '', email: '', message: '', _gotcha: '' });
      } else {
        const msg = String(result?.message || result?.error || '');
        if (/activat|confirm|verify/i.test(msg)) {
          setStatus('unconfigured');
          setFeedback(
            `One-time activation needed: open ${PROFILE.email} and click the "Activate Form" link from FormSubmit. After that, all messages arrive directly in your inbox.`
          );
        } else {
          setStatus('error');
          setFeedback(
            msg ||
              'Could not send your message right now. Use the email button below to reach me directly.'
          );
        }
      }
    } catch {
      setStatus('error');
      setFeedback(
        'Network error while sending message. Please try again or email me directly below.'
      );
    }
  };

  return (
    <section
      id="contact"
      className="section contact"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact__top reveal">
          <p className="eyebrow">Get In Touch</p>
          <h2 id="contact-heading" className="contact__heading">
            LET&apos;S WORK
            <br />
            <span className="accent-word">TOGETHER</span>
          </h2>
        </div>

        <div className="contact__grid">
          {/* Direct details & editable social links */}
          <div className="contact__info reveal">
            <p className="contact__lead">
              I am open to Software Developer opportunities, internships, and
              collaborative projects. Reach out directly or send a message using
              the form.
            </p>

            <div className="contact__email-block">
              <span className="contact__label">Email</span>
              <div className="contact__email-row">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="contact__email-link"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  className="contact__copy-btn"
                  onClick={handleCopyEmail}
                  aria-label={copied ? 'Email copied' : 'Copy email address'}
                >
                  {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="contact__socials-wrap">
              <div className="contact__socials-head">
                <span className="contact__label">Profiles</span>
                {canEdit && (
                  <button
                    type="button"
                    className={`contact__edit-links-btn ${
                      showLinkEditor ? 'contact__edit-links-btn--active' : ''
                    }`}
                    onClick={() => {
                      if (editMode) {
                        setEditMode(false);
                        setManageLinks(false);
                      } else {
                        setManageLinks((prev) => !prev);
                      }
                    }}
                  >
                    {showLinkEditor ? 'Close' : 'Edit LinkedIn / GitHub'}
                  </button>
                )}
              </div>

              {showLinkEditor && (
                <form
                  className="contact__social-editor"
                  onSubmit={handleSaveSocials}
                >
                  <label className="field__label" htmlFor="edit-linkedin-url">
                    LinkedIn URL
                  </label>
                  <input
                    id="edit-linkedin-url"
                    type="text"
                    className="skill-add-form__input"
                    placeholder="https://www.linkedin.com/in/your-username"
                    value={linkDraft.linkedin}
                    onChange={(e) =>
                      setLinkDraft((prev) => ({
                        ...prev,
                        linkedin: e.target.value,
                      }))
                    }
                  />

                  <label className="field__label" htmlFor="edit-github-url">
                    GitHub URL
                  </label>
                  <input
                    id="edit-github-url"
                    type="text"
                    className="skill-add-form__input"
                    placeholder="https://github.com/your-username"
                    value={linkDraft.github}
                    onChange={(e) =>
                      setLinkDraft((prev) => ({
                        ...prev,
                        github: e.target.value,
                      }))
                    }
                  />

                  <div className="contact__social-editor-actions">
                    <button type="submit" className="skill-add-form__btn">
                      Save URLs
                    </button>
                    <span className="contact__social-hint">
                      Updates Hero, Menu, Projects &amp; Contact
                    </span>
                  </div>
                </form>
              )}

              <div className="contact__social-rows">
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__social-row"
                  title={socials.linkedin}
                >
                  <span className="contact__social-left">
                    <LinkedInIcon size={18} />
                    <span>LinkedIn</span>
                  </span>
                  <span className="contact__social-right">
                    {isPlaceholderSocialUrl(socials.linkedin) ? (
                      <span className="contact__placeholder-tag">
                        URL placeholder
                      </span>
                    ) : (
                      <span className="contact__saved-url">
                        {socials.linkedin.replace(/^https?:\/\/(www\.)?/i, '')}
                      </span>
                    )}
                    <ArrowUpRightIcon size={18} />
                  </span>
                </a>

                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__social-row"
                  title={socials.github}
                >
                  <span className="contact__social-left">
                    <GitHubIcon size={18} />
                    <span>GitHub</span>
                  </span>
                  <span className="contact__social-right">
                    {isPlaceholderSocialUrl(socials.github) ? (
                      <span className="contact__placeholder-tag">
                        URL placeholder
                      </span>
                    ) : (
                      <span className="contact__saved-url">
                        {socials.github.replace(/^https?:\/\/(www\.)?/i, '')}
                      </span>
                    )}
                    <ArrowUpRightIcon size={18} />
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Formspree Contact Form */}
          <form
            className="contact__form reveal"
            style={{ '--reveal-delay': '120ms' }}
            action={
              isPlaceholderFormspree(PROFILE.formspreeEndpoint)
                ? `https://formsubmit.co/${PROFILE.email}`
                : PROFILE.formspreeEndpoint
            }
            method="POST"
            onSubmit={handleSubmit}
            noValidate
          >
            <input
              type="text"
              name="_gotcha"
              value={formData._gotcha}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              className="contact__honeypot"
              aria-hidden="true"
            />

            <div className="field">
              <label htmlFor="contact-name" className="field__label">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                className={`field__input ${
                  errors.name ? 'field__input--error' : ''
                }`}
                value={formData.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'error-name' : undefined}
                required
              />
              {errors.name && (
                <p id="error-name" className="field__error" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="contact-email" className="field__label">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className={`field__input ${
                  errors.email ? 'field__input--error' : ''
                }`}
                value={formData.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'error-email' : undefined}
                required
              />
              {errors.email && (
                <p id="error-email" className="field__error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="contact-message" className="field__label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Tell me about the role, project, or opportunity..."
                className={`field__input field__textarea ${
                  errors.message ? 'field__input--error' : ''
                }`}
                value={formData.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'error-message' : undefined}
                required
              />
              {errors.message && (
                <p id="error-message" className="field__error" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="contact__form-footer">
              <button
                type="submit"
                className="btn btn--orange"
                disabled={status === 'submitting'}
              >
                <span>
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </span>
                <ArrowRightIcon size={16} />
              </button>
              <span className="contact__powered">
                Direct email delivery to {PROFILE.email}
              </span>
            </div>

            {feedback && (
              <div
                className={`contact__feedback contact__feedback--${status}`}
                role={status === 'error' ? 'alert' : 'status'}
              >
                <p>{feedback}</p>
                {(status === 'error' || status === 'unconfigured') && (
                  <a
                    href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                      `Portfolio inquiry from ${formData.name || 'Visitor'}`
                    )}&body=${encodeURIComponent(formData.message || '')}`}
                    className="contact__mailto-fallback"
                  >
                    Open in Email App →
                  </a>
                )}
              </div>
            )}
          </form>
        </div>

        {/* Footer */}
        <footer className="footer">
          <p className="footer__copy">
            © {new Date().getFullYear()} {PROFILE.brandName}. Built with React.js
            and CSS.
          </p>

          <nav className="footer__links" aria-label="Footer navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.id} href={`#${link.id}`} className="footer__link">
                {link.label}
              </a>
            ))}
          </nav>

          <a href="#home" className="footer__top" aria-label="Back to top">
            <span>Top</span>
            <ArrowUpIcon size={15} />
          </a>
        </footer>
      </div>
    </section>
  );
}
