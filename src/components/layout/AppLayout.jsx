import React, { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

const PAGE_META = {
  '/pos': { title: 'Kasir', subtitle: 'Proses transaksi pelanggan' },
  '/transactions': { title: 'Transaksi', subtitle: 'Riwayat pembayaran dan struk' },
  '/dashboard': { title: 'Ringkasan', subtitle: 'Performa penjualan kedai' },
  '/products': { title: 'Produk', subtitle: 'Katalog menu dan stok' }
};

export function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const meta = PAGE_META[location.pathname] || { title: 'Ulu Coffee POS', subtitle: '' };
  const isPosPage = location.pathname === '/pos';

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <button
        type="button"
        className={`sidebar-overlay ${sidebarOpen ? 'is-open' : ''}`}
        onClick={() => setSidebarOpen(false)}
        aria-label="Tutup navigasi"
      />

      <div className="app-main">
        <Topbar title={meta.title} subtitle={meta.subtitle} onMenuClick={() => setSidebarOpen(true)} />
        <main className={`page-content ${isPosPage ? 'page-content--pos' : ''}`}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
