export const STORE = {
  name: 'Ulu Coffee',
  tagline: 'Coffee & Eatery',
  address: 'Jl. Jenderal Sudirman No. 123, Padang',
  phone: '+62 812-3456-7890',
  email: 'halo@ulucoffee.id'
};

export const FALLBACK_IMAGE = '/assets/img/Espresso.jpeg';

export const ORDER_TYPES = [
  { value: 'dine-in', label: 'Dine-in', shortLabel: 'Dine-in' },
  { value: 'takeaway', label: 'Takeaway', shortLabel: 'Takeaway' }
];

export const PAYMENT_METHODS = [
  { value: 'Tunai', label: 'Tunai', description: 'Uang tunai' },
  { value: 'QRIS', label: 'QRIS', description: 'Scan QRIS' },
  { value: 'Debit', label: 'Kartu Debit', description: 'EDC / debit' }
];

export const ORDER_STATUS = {
  COMPLETED: 'Selesai',
  CANCELLED: 'Dibatalkan'
};

export const LOW_STOCK_THRESHOLD = 10;

export const getOrderTypeLabel = (orderType) =>
  ORDER_TYPES.find((type) => type.value === orderType)?.label || 'Dine-in';
