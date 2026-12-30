export default function StatCard({ label, value, variant = '', hint }) {
  return (
    <div className={`stat-card ${variant || 'total'}`}>
      <div className="stat-card-top">
        <span className="stat-label">{label}</span>
        <span className="stat-dot" aria-hidden="true" />
      </div>
      <div className="stat-value">{value}</div>
      {hint && <div className="stat-hint">{hint}</div>}
    </div>
  );
}
