import React from 'react';

export function Badge({ children, variant = 'neutral', dot = false, className = '' }) {
  return (
    <span className={`badge badge-${variant} ${dot ? 'badge-dot' : ''} ${className}`.trim()}>
      {dot && <span className="badge-dot-mark" aria-hidden="true" />}
      {children}
    </span>
  );
}
