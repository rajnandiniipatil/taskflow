import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { getErrorMessage } from '../api/axios';
import { useAuth } from '../context/AuthContext';
import Alert from '../components/Alert';
import EmptyState from '../components/EmptyState';
import Loader from '../components/Loader';
import StatCard from '../components/StatCard';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [reloadKey, setReloadKey] = useState(0); // bump to refetch

  useEffect(() => {
    let cancelled = false;
    api
      .get('/tasks/stats')
      .then((res) => {
        if (!cancelled) { setStats(res.data); setError(''); }
      })
      .catch((err) => {
        if (!cancelled) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [reloadKey]);

  const handleCreate = async (data) => {
    await api.post('/tasks', data); // throws on failure; TaskForm shows the error
    setFormOpen(false);
    setReloadKey((k) => k + 1);
    setSuccess('Task added successfully');
    setTimeout(() => setSuccess(''), 3000);
  };

  const completionRate = stats && stats.total > 0
    ? Math.round((stats.completed / stats.total) * 100)
    : 0;

  return (
    <div className="page-stack">
      <section className="hero-banner" aria-label="Workspace overview">
        <div className="hero-content">
          <span className="eyebrow">Personal Workspace</span>
          <h1>Welcome, {user.name}.</h1>
          <p className="hero-subtitle">
            Bring calm structure to your day. Track upcoming priorities, stay focused on what is in motion, and celebrate progress.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn btn-primary btn-lg" onClick={() => setFormOpen(true)}>
              + Add Task <span aria-hidden="true">→</span>
            </button>
            <Link to="/tasks" className="btn btn-white btn-lg">
              View My Tasks <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-illustration" aria-hidden="true">
            <svg viewBox="0 0 360 250" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Sunlit arched backdrop */}
              <path d="M70 230V118C70 57.2487 119.249 8 180 8C240.751 8 290 57.2487 290 118V230H70Z" fill="#FAF7F2" stroke="#E4DDD0" strokeWidth="1.5" />
              <circle cx="236" cy="68" r="24" fill="#E8F3F6" />

              {/* Subtle framed botanical stems */}
              <path d="M180 176V96" stroke="#1D5C43" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M180 144C158 142 140 126 138 106C159 107 176 122 180 144Z" fill="#7AB89B" />
              <path d="M180 132C204 128 222 110 223 89C201 91 184 108 180 132Z" fill="#008659" />
              <path d="M180 108C163 100 154 83 157 65C175 72 184 89 180 108Z" fill="#A5D1BC" />
              <path d="M180 160C199 158 214 146 216 131C198 132 184 143 180 160Z" fill="#469674" />

              {/* Minimal ceramic planter */}
              <path d="M148 175H212L204 218C203.2 222.5 199.3 226 194.7 226H165.3C160.7 226 156.8 222.5 156 218L148 175Z" fill="#FFFFFF" stroke="#D8CFC1" strokeWidth="1.5" />
              <rect x="142" y="168" width="76" height="9" rx="4.5" fill="#F2ECE2" stroke="#D8CFC1" strokeWidth="1.5" />

              {/* Floating minimal paper card */}
              <rect x="44" y="136" width="78" height="58" rx="8" fill="#FFFFFF" stroke="#E2DACD" strokeWidth="1.3" />
              <circle cx="58" cy="154" r="4" fill="#008659" />
              <rect x="68" y="151" width="40" height="5" rx="2.5" fill="#D5DDD8" />
              <rect x="54" y="165" width="54" height="4" rx="2" fill="#E8E3DA" />
              <rect x="54" y="175" width="38" height="4" rx="2" fill="#E8E3DA" />

              {/* Soft botanical leaf accent card on right */}
              <rect x="242" y="118" width="72" height="52" rx="8" fill="#FFFFFF" stroke="#E2DACD" strokeWidth="1.3" />
              <rect x="254" y="132" width="32" height="5" rx="2.5" fill="#BBD9E2" />
              <rect x="254" y="144" width="48" height="4" rx="2" fill="#E8E3DA" />
              <rect x="254" y="154" width="34" height="4" rx="2" fill="#E8E3DA" />
            </svg>
          </div>

          <div className="hero-status-card">
            {stats && stats.total > 0 ? (
              <>
                <div className="hero-status-row">
                  <span className="hero-status-label">Completion Progress</span>
                  <span className="hero-status-value">{completionRate}%</span>
                </div>
                <div className="hero-progress-track" role="progressbar" aria-valuenow={completionRate} aria-valuemin={0} aria-valuemax={100}>
                  <div className="hero-progress-fill" style={{ width: `${completionRate}%` }} />
                </div>
                <p className="hero-status-meta">
                  {stats.completed} of {stats.total} {stats.total === 1 ? 'task' : 'tasks'} completed
                </p>
              </>
            ) : (
              <div className="hero-status-empty">
                <span className="hero-status-dot" aria-hidden="true" />
                <span>
                  {loading ? 'Loading your workspace...' : 'A clean slate — add your first task to begin.'}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      <Alert type="success" message={success} />
      <Alert message={error} />

      {loading ? (
        <Loader />
      ) : stats && (
        <>
          <section aria-label="Task statistics">
            <div className="stats-grid">
              <StatCard label="Total Tasks" value={stats.total} hint="All saved items" />
              <StatCard label="Pending" value={stats.pending} variant="pending" hint="Waiting to begin" />
              <StatCard label="In Progress" value={stats.inProgress} variant="progress" hint="Currently active" />
              <StatCard label="Completed" value={stats.completed} variant="completed" hint="Finished & done" />
            </div>
          </section>

          <section className="section recent-section" aria-label="Recent tasks">
            <div className="section-header">
              <div>
                <h2>Recent Tasks</h2>
                <p className="section-subtitle">Your most recently created items at a glance.</p>
              </div>
              <Link to="/tasks" className="editorial-link">
                View all tasks <span aria-hidden="true">→</span>
              </Link>
            </div>

            {stats.recentTasks.length === 0 ? (
              <EmptyState
                title="No tasks yet"
                message="Create your first task to bring calm structure to your week."
                actionLabel="+ Add Task"
                onAction={() => setFormOpen(true)}
              />
            ) : (
              <div className="task-list compact-list">
                {stats.recentTasks.map((task) => (
                  <TaskItem key={task._id} task={task} compact />
                ))}
              </div>
            )}
          </section>
        </>
      )}

      {formOpen && <TaskForm task={null} onSubmit={handleCreate} onCancel={() => setFormOpen(false)} />}
    </div>
  );
}
