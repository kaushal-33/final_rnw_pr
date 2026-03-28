export default function StatCard({ icon, label, value, color = 'var(--accent)' }) {
  return (
    <div className="stat-card card card-elevated">
      <div className="stat-card-icon" style={{ background: `${color}20`, color }}>
        {icon}
      </div>
      <div className="stat-card-info">
        <span className="stat-card-value">{value}</span>
        <span className="stat-card-label">{label}</span>
      </div>

      <style>{`
        .stat-card {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 20px 24px;
        }

        .stat-card-icon {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.3rem;
          flex-shrink: 0;
        }

        .stat-card-info {
          display: flex;
          flex-direction: column;
        }

        .stat-card-value {
          font-size: 1.5rem;
          font-weight: 700;
          line-height: 1.2;
        }

        .stat-card-label {
          font-size: 0.8125rem;
          color: var(--text-secondary);
          margin-top: 2px;
        }
      `}</style>
    </div>
  );
}
