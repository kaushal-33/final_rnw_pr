export default function PlanCard({
  plan,
  onSubscribe,
  onEdit,
  onDelete,
  isCurrentPlan = false,
  showAdminActions = false,
}) {
  return (
    <div className={`plan-card card card-elevated ${isCurrentPlan ? 'plan-card-active' : ''}`}>
      {isCurrentPlan && <span className="plan-card-badge">Current Plan</span>}

      <h3 className="plan-card-name">{plan.name}</h3>

      <div className="plan-card-price">
        <span className="plan-card-amount">${plan.price}</span>
        <span className="plan-card-period">/ {plan.durationInDays} days</span>
      </div>

      {plan.features && plan.features.length > 0 && (
        <ul className="plan-card-features">
          {plan.features.map((feature, i) => (
            <li key={i}>
              <span className="plan-card-check">✓</span>
              {feature}
            </li>
          ))}
        </ul>
      )}

      <div className="plan-card-actions">
        {onSubscribe && !isCurrentPlan && (
          <button className="btn btn-primary" onClick={() => onSubscribe(plan._id)}>
            Subscribe
          </button>
        )}
        {isCurrentPlan && (
          <button className="btn btn-secondary" disabled>
            Active
          </button>
        )}
        {showAdminActions && (
          <>
            <button className="btn btn-secondary btn-sm" onClick={() => onEdit(plan)}>
              ✏️ Edit
            </button>
            <button className="btn btn-danger btn-sm" onClick={() => onDelete(plan._id)}>
              🗑️ Delete
            </button>
          </>
        )}
      </div>

      <style>{`
        .plan-card {
          display: flex;
          flex-direction: column;
          padding: 28px;
          position: relative;
          overflow: hidden;
        }

        .plan-card-active {
          border-color: var(--accent);
          box-shadow: 0 0 20px var(--accent-glow);
        }

        .plan-card-badge {
          position: absolute;
          top: 16px;
          right: -28px;
          background: var(--accent-gradient);
          color: white;
          padding: 4px 36px;
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          transform: rotate(45deg);
        }

        .plan-card-name {
          font-size: 1.2rem;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .plan-card-price {
          display: flex;
          align-items: baseline;
          gap: 4px;
          margin-bottom: 20px;
        }

        .plan-card-amount {
          font-size: 2.25rem;
          font-weight: 700;
          background: var(--accent-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .plan-card-period {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .plan-card-features {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 24px;
          flex: 1;
        }

        .plan-card-features li {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .plan-card-check {
          color: var(--success);
          font-weight: 700;
          font-size: 0.8rem;
        }

        .plan-card-actions {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .plan-card-actions .btn {
          flex: 1;
        }
      `}</style>
    </div>
  );
}
