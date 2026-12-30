import { usePortfolio } from '../context/PortfolioContext';
import './EditToolbar.css';

export function EditToolbar() {
  const { editMode, setEditMode, toast, resetAll, exportJson } = usePortfolio();

  return (
    <>
      {toast && (
        <div
          className={`toast toast--${toast.type}`}
          role={toast.type === 'error' ? 'alert' : 'status'}
          aria-live="polite"
        >
          {toast.message}
        </div>
      )}

      <div
        className={`edit-bar ${editMode ? 'edit-bar--active' : ''}`}
        role="region"
        aria-label="Portfolio customization tools"
      >
        {editMode ? (
          <>
            <span className="edit-bar__status">
              <span className="edit-bar__dot" aria-hidden="true" />
              Edit Mode
            </span>
            <button
              type="button"
              className="edit-bar__action"
              onClick={exportJson}
            >
              Export JSON
            </button>
            <button
              type="button"
              className="edit-bar__action edit-bar__action--danger"
              onClick={() => {
                if (
                  window.confirm(
                    'Reset all custom photos, skills, screenshots, and certifications back to defaults?'
                  )
                ) {
                  resetAll();
                }
              }}
            >
              Reset
            </button>
            <button
              type="button"
              className="edit-bar__toggle edit-bar__toggle--done"
              onClick={() => setEditMode(false)}
            >
              Done
            </button>
          </>
        ) : (
          <button
            type="button"
            className="edit-bar__toggle"
            onClick={() => setEditMode(true)}
            title="Upload photos, screenshots, certificates, and manage skills"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
            <span>Edit Portfolio</span>
          </button>
        )}
      </div>
    </>
  );
}
