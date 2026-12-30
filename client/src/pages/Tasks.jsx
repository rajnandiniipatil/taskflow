import { useEffect, useState } from 'react';
import api, { getErrorMessage } from '../api/axios';
import Alert from '../components/Alert';
import ConfirmModal from '../components/ConfirmModal';
import EmptyState from '../components/EmptyState';
import Loader from '../components/Loader';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [filters, setFilters] = useState({ search: '', status: '', priority: '' });
  const [reloadKey, setReloadKey] = useState(0);

  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Fetch whenever filters change (search is debounced) or after a save/delete
  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const { data } = await api.get('/tasks', { params: filters });
        if (!cancelled) { setTasks(data.tasks); setError(''); }
      } catch (err) {
        if (!cancelled) setError(getErrorMessage(err));
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 300);
    // Cleanup cancels the timer AND ignores stale responses
    return () => { cancelled = true; clearTimeout(timer); };
  }, [filters, reloadKey]);

  const showSuccess = (message) => {
    setSuccess(message);
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleFilterChange = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });
  const clearFilters = () => setFilters({ search: '', status: '', priority: '' });

  const openAdd = () => { setEditingTask(null); setFormOpen(true); };
  const openEdit = (task) => { setEditingTask(task); setFormOpen(true); };
  const closeForm = () => { setFormOpen(false); setEditingTask(null); };

  // Same handler for add and edit; the form just reports "here's the data"
  const handleSave = async (data) => {
    if (editingTask) {
      await api.put(`/tasks/${editingTask._id}`, data);
      showSuccess('Task updated successfully');
    } else {
      await api.post('/tasks', data);
      showSuccess('Task added successfully');
    }
    closeForm();
    setReloadKey((k) => k + 1);
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/tasks/${deleteTarget._id}`);
      showSuccess('Task deleted successfully');
      setReloadKey((k) => k + 1);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  const hasFilters = filters.search || filters.status || filters.priority;

  return (
    <div className="page-stack">
      <section className="tasks-header-banner">
        <div>
          <span className="eyebrow">Task Collection</span>
          <h1>My Tasks</h1>
          <p className="tasks-header-subtitle">
            Create, filter, and refine every commitment at your own pace.
          </p>
        </div>
        <div className="tasks-header-actions">
          {!loading && (
            <span className="task-count-pill">
              {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
            </span>
          )}
          <button type="button" className="btn btn-primary btn-lg" onClick={openAdd}>
            + Add Task <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>

      <Alert type="success" message={success} />
      <Alert message={error} />

      <div className={`toolbar ${hasFilters ? 'has-clear' : ''}`}>
        <div className="search-field">
          <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            name="search"
            placeholder="Search tasks by title..."
            value={filters.search}
            onChange={handleFilterChange}
            aria-label="Search tasks"
          />
        </div>

        <select name="status" value={filters.status} onChange={handleFilterChange} aria-label="Filter by status">
          <option value="">All statuses</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <select name="priority" value={filters.priority} onChange={handleFilterChange} aria-label="Filter by priority">
          <option value="">All priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        {hasFilters && (
          <button type="button" className="btn btn-outline btn-sm toolbar-clear" onClick={clearFilters}>
            Reset
          </button>
        )}
      </div>

      {loading ? (
        <Loader />
      ) : tasks.length === 0 ? (
        <div className="section">
          {hasFilters ? (
            <EmptyState
              title="No matching tasks"
              message="Try adjusting or clearing your search and filters to see more items."
              actionLabel="Clear filters"
              onAction={clearFilters}
            />
          ) : (
            <EmptyState
              title="No tasks yet"
              message="Create your first task to start organizing your work."
              actionLabel="+ Add Task"
              onAction={openAdd}
            />
          )}
        </div>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <TaskItem key={task._id} task={task} onEdit={openEdit} onDelete={setDeleteTarget} />
          ))}
        </div>
      )}

      {formOpen && <TaskForm task={editingTask} onSubmit={handleSave} onCancel={closeForm} />}

      {deleteTarget && (
        <ConfirmModal
          title="Delete this task?"
          message={`"${deleteTarget.title}" will be permanently removed. This action cannot be undone.`}
          loading={deleting}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
