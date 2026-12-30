import { formatDate, isOverdue, toClassName } from '../utils/format';

// onEdit / onDelete are optional: the dashboard shows tasks read-only
export default function TaskItem({ task, onEdit, onDelete, compact = false }) {
  const overdue = isOverdue(task);
  const statusSlug = toClassName(task.status);
  const prioritySlug = toClassName(task.priority);

  return (
    <article className={`task-item ${compact ? 'compact' : ''}`}>
      <div className="task-main">
        <div className="task-title-row">
          <span className={`task-status-dot dot-${statusSlug}`} aria-hidden="true" />
          <h3 className="task-title">{task.title}</h3>
        </div>

        {task.description && <p className="task-desc">{task.description}</p>}

        <div className="task-meta">
          <span className={`badge badge-${statusSlug}`}>{task.status}</span>
          <span className={`badge badge-${prioritySlug}`}>{task.priority} Priority</span>
          {task.dueDate && (
            <span className={`task-due ${overdue ? 'is-overdue' : ''}`}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
              Due {formatDate(task.dueDate)}{overdue ? ' (Overdue)' : ''}
            </span>
          )}
        </div>
      </div>

      {(onEdit || onDelete) && (
        <div className="task-actions">
          {onEdit && (
            <button type="button" className="btn btn-outline btn-sm" onClick={() => onEdit(task)}>
              Edit
            </button>
          )}
          {onDelete && (
            <button type="button" className="btn btn-danger btn-sm" onClick={() => onDelete(task)}>
              Delete
            </button>
          )}
        </div>
      )}
    </article>
  );
}
