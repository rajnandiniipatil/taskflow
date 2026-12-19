import { formatDate, isOverdue, toClassName } from '../utils/format';

// onEdit / onDelete are optional: the dashboard shows tasks read-only
export default function TaskItem({ task, onEdit, onDelete, compact = false }) {
  return (
    <div className={`task-item ${compact ? 'compact' : ''}`}>
      <div className="task-main">
        <div className="task-title">{task.title}</div>
        {task.description && <div className="task-desc">{task.description}</div>}
        <div className="task-meta">
          <span className={`badge badge-${toClassName(task.status)}`}>{task.status}</span>
          <span className={`badge badge-${toClassName(task.priority)}`}>{task.priority}</span>
          {task.dueDate && (
            <span style={isOverdue(task) ? { color: 'var(--danger)', fontWeight: 700 } : undefined}>
              Due {formatDate(task.dueDate)}{isOverdue(task) ? ' (overdue)' : ''}
            </span>
          )}
        </div>
      </div>

      {(onEdit || onDelete) && (
        <div className="task-actions">
          {onEdit && (
            <button className="btn btn-secondary btn-sm" onClick={() => onEdit(task)}>Edit</button>
          )}
          {onDelete && (
            <button className="btn btn-danger btn-sm" onClick={() => onDelete(task)}>Delete</button>
          )}
        </div>
      )}
    </div>
  );
}