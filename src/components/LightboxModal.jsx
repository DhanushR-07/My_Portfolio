import { useEffect } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { CloseIcon } from './Icons';
import './LightboxModal.css';

export function LightboxModal() {
  const { lightbox, setLightbox } = usePortfolio();

  useEffect(() => {
    if (!lightbox) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightbox, setLightbox]);

  if (!lightbox) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={lightbox.title || 'Image preview'}
      onClick={() => setLightbox(null)}
    >
      <div
        className="lightbox__dialog"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="lightbox__header">
          <div>
            {lightbox.title && (
              <h3 className="lightbox__title">{lightbox.title}</h3>
            )}
            {lightbox.subtitle && (
              <p className="lightbox__subtitle">{lightbox.subtitle}</p>
            )}
          </div>
          <button
            type="button"
            className="lightbox__close"
            onClick={() => setLightbox(null)}
            aria-label="Close preview"
          >
            <CloseIcon size={20} />
          </button>
        </div>

        <div className="lightbox__media">
          <img
            src={lightbox.src}
            alt={lightbox.title || 'Preview'}
            className="lightbox__image"
          />
        </div>
      </div>
    </div>
  );
}
