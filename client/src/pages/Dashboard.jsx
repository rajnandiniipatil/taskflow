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

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Welcome, {user.name}</h1>
          <p>Here is an overview of your tasks.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setFormOpen(true)}>+ Add Task</button>
      </div>

      <Alert type="success" message={success} />
      <Alert message={error} />

      {loading ? (
        <Loader />
      ) : stats && (
        <>
          <div className="stats-grid">
            <StatCard label="Total Tasks" value={stats.total} />
            <StatCard label="Pending" value={stats.pending} variant="pending" />
            <StatCard label="In Progress" value={stats.inProgress} variant="progress" />
            <StatCard label="Completed" value={stats.completed} variant="completed" />
          </div>

          <div className="section">
            <div className="page-header" style={{ marginBottom: 14 }}>
              <h2>Recent Tasks</h2>
              <Link to="/tasks">View all</Link>
            </div>
            {stats.recentTasks.length === 0 ? (
              <EmptyState
                title="No tasks yet"
                message="Create your first task to get started."
                actionLabel="+ Add Task"
                onAction={() => setFormOpen(true)}
              />
            ) : (
              <div className="task-list">
                {stats.recentTasks.map((task) => (
                  <TaskItem key={task._id} task={task} compact />
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {formOpen && <TaskForm task={null} onSubmit={handleCreate} onCancel={() => setFormOpen(false)} />}
    </>
  );
}