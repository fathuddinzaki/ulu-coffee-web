import React from 'react';

export function StatCard({ icon: Icon, label, value, hint, trend, tone = 'gold' }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon stat-icon--${tone}`}>
        {Icon && <Icon size={20} />}
      </div>
      <div className="stat-content">
        <p className="stat-label">{label}</p>
        <p className="stat-value">{value}</p>
        <div className="stat-meta">
          {trend && <span className={`stat-trend stat-trend--${trend.tone || 'up'}`}>{trend.label}</span>}
          {hint && <span className="stat-hint">{hint}</span>}
        </div>
      </div>
    </article>
  );
}
