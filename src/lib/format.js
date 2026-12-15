const rupiahFormatter = new Intl.NumberFormat('id-ID', {
  maximumFractionDigits: 0
});

export const formatNumber = (value) => rupiahFormatter.format(Number(value) || 0);

export const formatRupiah = (value) => `Rp ${formatNumber(value)}`;

export const formatCompactRupiah = (value) => {
  const amount = Number(value) || 0;
  if (amount >= 1_000_000) {
    return `Rp${(amount / 1_000_000).toFixed(1).replace('.', ',')}jt`;
  }
  if (amount >= 1_000) {
    return `Rp${Math.round(amount / 1_000)}rb`;
  }
  return `Rp${amount}`;
};

const toDate = (value) => {
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

export const formatDateTime = (value) => {
  const date = toDate(value);
  if (!date) return '-';
  return date.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const formatDate = (value) => {
  const date = toDate(value);
  if (!date) return '-';
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
};

export const formatTime = (value) => {
  const date = toDate(value);
  if (!date) return '-';
  return date.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const formatLongDate = (value = new Date()) => {
  const date = toDate(value);
  if (!date) return '-';
  return date.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
};

export const formatShortDate = (value) => {
  const date = toDate(value);
  if (!date) return '-';
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short'
  });
};

export const toDateKey = (value = new Date()) => {
  const date = toDate(value) || new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const startOfDay = (value = new Date()) => {
  const date = toDate(value) || new Date();
  date.setHours(0, 0, 0, 0);
  return date;
};

export const addDays = (value, amount) => {
  const date = new Date(value);
  date.setDate(date.getDate() + amount);
  return date;
};
