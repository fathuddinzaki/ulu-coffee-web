import React, { useEffect, useState } from 'react';
import { CalendarDays, Clock, Menu } from 'lucide-react';
import { useAuth } from '../../features/auth/AuthContext';
import { Avatar } from '../ui/Avatar';

const formatDate = (date) =>
  date.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

const formatTime = (date) =>
  date.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit'
  });

export function Topbar({ title, subtitle, onMenuClick }) {
  const { user, roleLabel } = useAuth();
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="menu-toggle"
          onClick={onMenuClick}
          aria-label="Buka navigasi"
        >
          <Menu size={21} />
        </button>
        <div className="topbar-title">
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </div>

      <div className="topbar-actions">
        <div className="clock-chip" title={`${formatDate(now)} • ${formatTime(now)}`}>
          <CalendarDays size={15} className="clock-date-icon" />
          <span className="clock-date">{formatDate(now)}</span>
          <span className="clock-divider" aria-hidden="true" />
          <Clock size={15} className="clock-time-icon" />
          <span className="clock-time">{formatTime(now)}</span>
        </div>

        <div className="topbar-user">
          <Avatar name={user?.name} size="sm" />
          <div className="topbar-user-meta">
            <strong>{user?.name}</strong>
            <span>{roleLabel}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
