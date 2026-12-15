import React, { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Coffee,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Printer,
  ShieldCheck,
  ShoppingCart
} from 'lucide-react';
import { useAuth } from './AuthContext';
import { STORE } from '../../lib/constants';

const DEMO_ACCOUNTS = [
  {
    label: 'Administrator',
    email: 'admin@toko.com',
    password: 'admin123',
    hint: 'Akses penuh termasuk manajemen produk'
  },
  {
    label: 'Kasir',
    email: 'kasir@ulucoffee.id',
    password: 'kasir123',
    hint: 'Akses kasir dan riwayat transaksi'
  }
];

export function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  if (user) {
    return <Navigate to="/pos" replace />;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');

    const result = login(email, password);
    if (!result.success) {
      setError(result.message);
      return;
    }

    const fromPath = location.state?.from?.pathname;
    const destination = fromPath && fromPath !== '/login' ? fromPath : '/pos';
    navigate(destination, { replace: true });
  };

  const fillDemoAccount = (account) => {
    setEmail(account.email);
    setPassword(account.password);
    setError('');
  };

  return (
    <div className="login-page">
      <section className="login-showcase">
        <div className="login-showcase-bg" aria-hidden="true" />
        <div className="login-showcase-overlay" aria-hidden="true" />

        <div className="login-showcase-content">
          <div className="login-brand">
            <span className="brand-mark brand-mark--light">
              <Coffee size={22} />
            </span>
            <div>
              <strong>{STORE.name}</strong>
              <span>Point of Sale</span>
            </div>
          </div>

          <div className="login-hero">
            <span className="eyebrow">Sistem Kasir Terpadu</span>
            <h1>Kelola transaksi kedai lebih cepat, rapi, dan akurat.</h1>
            <p>
              Satu panel untuk mencatat pesanan, memproses pembayaran, mengatur stok menu, dan
              memantau penjualan harian {STORE.name}.
            </p>

            <ul className="login-features">
              <li>
                <span className="login-feature-icon">
                  <ShoppingCart size={17} />
                </span>
                <div>
                  <strong>Kasir responsif</strong>
                  <span>Pilih menu, atur pesanan, dan bayar dalam hitungan detik.</span>
                </div>
              </li>
              <li>
                <span className="login-feature-icon">
                  <Printer size={17} />
                </span>
                <div>
                  <strong>Struk siap cetak</strong>
                  <span>Struk transaksi otomatis dengan rincian pembayaran dan kembalian.</span>
                </div>
              </li>
              <li>
                <span className="login-feature-icon">
                  <BarChart3 size={17} />
                </span>
                <div>
                  <strong>Laporan & stok terpantau</strong>
                  <span>Pantau penjualan harian, produk terlaris, dan stok menipis.</span>
                </div>
              </li>
            </ul>
          </div>

          <p className="login-showcase-footer">
            &copy; {new Date().getFullYear()} {STORE.name} &bull; Sistem POS internal
          </p>
        </div>
      </section>

      <section className="login-panel">
        <div className="login-card">
          <div className="login-mobile-brand">
            <span className="brand-mark">
              <Coffee size={20} />
            </span>
            <strong>{STORE.name} POS</strong>
          </div>

          <div className="login-heading">
            <span className="login-badge">
              <ShieldCheck size={14} />
              Akses Staf
            </span>
            <h2>Masuk ke Panel Kasir</h2>
            <p>Gunakan akun staf yang terdaftar untuk melanjutkan.</p>
          </div>

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="login-email">Email</label>
              <div className="input-with-icon">
                <Mail size={17} />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="nama@ulucoffee.id"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="login-password">Password</label>
              <div className="input-with-icon">
                <Lock size={17} />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
                <button
                  type="button"
                  className="input-icon-button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-gold btn-lg login-submit">
              <span>Masuk ke POS</span>
              <ArrowRight size={18} />
            </button>
          </form>

          <div className="login-divider">
            <span>Akun demo</span>
          </div>

          <div className="login-demo-grid">
            {DEMO_ACCOUNTS.map((account) => (
              <button
                key={account.email}
                type="button"
                className="login-demo-card"
                onClick={() => fillDemoAccount(account)}
              >
                <strong>{account.label}</strong>
                <span>{account.email}</span>
                <small>{account.hint}</small>
              </button>
            ))}
          </div>
          <p className="login-note">Klik salah satu akun demo untuk mengisi kredensial secara otomatis.</p>
        </div>
      </section>
    </div>
  );
}
