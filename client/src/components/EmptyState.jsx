export default function EmptyState({ title, message, actionLabel, onAction }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 21c4.5-2.2 7-6 7-11V5.5L12 3 5 5.5V10c0 5 2.5 8.8 7 11z" />
          <path d="M9.5 12.2l1.8 1.8 3.6-3.8" />
        </svg>
      </div>
      <h3>{title}</h3>
      <p>{message}</p>
      {actionLabel && (
        <button type="button" className="btn btn-primary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
