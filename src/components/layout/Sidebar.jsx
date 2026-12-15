import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Coffee,
  LayoutDashboard,
  LogOut,
  Package,
  ReceiptText,
  ShoppingCart
} from 'lucide-react';
import { useAuth } from '../../features/auth/AuthContext';
import { useOrders } from '../../features/orders/OrdersContext';
import { useProducts } from '../../features/products/ProductsContext';
import { Avatar } from '../ui/Avatar';
import { LOW_STOCK_THRESHOLD, STORE } from '../../lib/constants';
import { toDateKey } from '../../lib/format';

export function Sidebar({ open, onClose }) {
  const { user, logout, isAdmin, roleLabel } = useAuth();
  const { orders } = useOrders();
  const { products } = useProducts();

  const todayKey = toDateKey(new Date());
  const todayTransactions = orders.filter((order) => toDateKey(order.createdAt) === todayKey).length;
  const lowStockCount = products.filter(
    (product) => product.stock > 0 && product.stock <= LOW_STOCK_THRESHOLD
  ).length;

  const sections = [
    {
      label: 'Operasional',
      items: [
        { to: '/pos', label: 'Kasir (POS)', icon: ShoppingCart },
        { to: '/transactions', label: 'Transaksi', icon: ReceiptText, badge: todayTransactions }
      ]
    },
    {
      label: 'Manajemen',
      items: [
        { to: '/dashboard', label: 'Ringkasan', icon: LayoutDashboard },
        ...(isAdmin
          ? [{ to: '/products', label: 'Produk', icon: Package, badge: lowStockCount, badgeTone: 'warning' }]
          : [])
      ]
    }
  ];

  const handleLogout = () => {
    logout();
    onClose?.();
  };

  return (
    <aside className={`sidebar ${open ? 'is-open' : ''}`}>
      <div className="sidebar-brand">
        <span className="brand-mark">
          <Coffee size={22} />
        </span>
        <div className="brand-text">
          <strong>{STORE.name}</strong>
          <span>POS System</span>
        </div>
      </div>

      <nav className="sidebar-nav" aria-label="Navigasi utama">
        {sections.map((section) => (
          <div className="nav-section" key={section.label}>
            <span className="nav-section-label">{section.label}</span>
            {section.items.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/pos'}
                  onClick={onClose}
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                  <Icon size={19} className="nav-icon" />
                  <span className="nav-label">{item.label}</span>
                  {item.badge > 0 && (
                    <span className={`nav-badge ${item.badgeTone === 'warning' ? 'nav-badge--warning' : ''}`}>
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-card">
          <Avatar name={user?.name} size="md" />
          <div className="user-meta">
            <strong>{user?.name}</strong>
            <span>{roleLabel}</span>
          </div>
          <button type="button" className="logout-btn" onClick={handleLogout} title="Keluar dari aplikasi">
            <LogOut size={17} />
          </button>
        </div>
        <p className="sidebar-note">Shift kasir aktif</p>
      </div>
    </aside>
  );
}
