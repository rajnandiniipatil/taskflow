import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  return (
    <div className="page-header">
      <div>
        <h1>Welcome, {user.name}</h1>
        <p>Dashboard coming in Phase 6B.</p>
      </div>
    </div>
  );
}