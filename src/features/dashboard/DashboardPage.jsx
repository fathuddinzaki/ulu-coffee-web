import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Banknote,
  CheckCircle2,
  Coffee,
  CreditCard,
  Plus,
  QrCode,
  ReceiptText,
  ShoppingBag,
  TriangleAlert,
  Wallet
} from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { useOrders } from '../orders/OrdersContext';
import { useProducts } from '../products/ProductsContext';
import { PageHeader } from '../../components/ui/PageHeader';
import { StatCard } from '../../components/ui/StatCard';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { formatCompactRupiah, formatRupiah, formatTime, addDays, startOfDay, toDateKey } from '../../lib/format';
import { getOrderTypeLabel, LOW_STOCK_THRESHOLD, PAYMENT_METHODS, STORE } from '../../lib/constants';
import { handleImageError, resolveAssetUrl } from '../../lib/image';

const PAYMENT_ICONS = {
  Tunai: Banknote,
  QRIS: QrCode,
  Debit: CreditCard
};

const sumOrderItems = (order) => order.items.reduce((sum, item) => sum + item.qty, 0);

export function DashboardPage() {
  const { user, isAdmin } = useAuth();
  const { orders } = useOrders();
  const { products } = useProducts();

  const todayKey = toDateKey(new Date());

  const completedOrders = useMemo(
    () => orders.filter((order) => order.status === 'Selesai'),
    [orders]
  );

  const todayOrders = useMemo(
    () => completedOrders.filter((order) => toDateKey(order.createdAt) === todayKey),
    [completedOrders, todayKey]
  );

  const yesterdayOrders = useMemo(() => {
    const key = toDateKey(addDays(new Date(), -1));
    return completedOrders.filter((order) => toDateKey(order.createdAt) === key);
  }, [completedOrders]);

  const todayRevenue = todayOrders.reduce((sum, order) => sum + order.total, 0);
  const yesterdayRevenue = yesterdayOrders.reduce((sum, order) => sum + order.total, 0);
  const todayItems = todayOrders.reduce((sum, order) => sum + sumOrderItems(order), 0);
  const averageTransaction = todayOrders.length > 0 ? todayRevenue / todayOrders.length : 0;

  const revenueDelta =
    yesterdayRevenue > 0 ? ((todayRevenue - yesterdayRevenue) / yesterdayRevenue) * 100 : null;

  const lowStockProducts = useMemo(
    () =>
      [...products]
        .filter((product) => product.stock <= LOW_STOCK_THRESHOLD)
        .sort((a, b) => a.stock - b.stock),
    [products]
  );

  const weekData = useMemo(() => {
    const now = new Date();
    const days = Array.from({ length: 7 }, (_, index) => {
      const date = addDays(startOfDay(now), -(6 - index));
      const key = toDateKey(date);
      const dayOrders = completedOrders.filter((order) => toDateKey(order.createdAt) === key);

      return {
        key,
        total: dayOrders.reduce((sum, order) => sum + order.total, 0),
        count: dayOrders.length,
        label: date.toLocaleDateString('id-ID', { weekday: 'short' }),
        dateNumber: date.getDate()
      };
    });

    return {
      days,
      max: Math.max(...days.map((day) => day.total), 1),
      weekTotal: days.reduce((sum, day) => sum + day.total, 0)
    };
  }, [completedOrders]);

  const topProducts = useMemo(() => {
    const map = new Map();

    completedOrders.forEach((order) => {
      order.items.forEach((item) => {
        const current = map.get(item.id) || {
          id: item.id,
          name: item.name,
          qty: 0,
          revenue: 0
        };
        current.qty += item.qty;
        current.revenue += item.price * item.qty;
        map.set(item.id, current);
      });
    });

    return [...map.values()].sort((a, b) => b.qty - a.qty).slice(0, 5);
  }, [completedOrders]);

  const paymentBreakdown = useMemo(
    () =>
      PAYMENT_METHODS.map((method) => {
        const methodOrders = todayOrders.filter((order) => order.paymentMethod === method.value);
        return {
          ...method,
          total: methodOrders.reduce((sum, order) => sum + order.total, 0),
          count: methodOrders.length
        };
      }),
    [todayOrders]
  );

  const recentOrders = useMemo(
    () => [...orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 6),
    [orders]
  );

  const topQty = topProducts[0]?.qty || 1;
  const firstName = user?.name?.split(' ')[0] || 'Tim';

  return (
    <div className="page-stack">
      <PageHeader
        title="Ringkasan Penjualan"
        description={`Halo ${firstName}, ini performa ${STORE.name} hari ini.`}
        actions={
          <Link to="/pos" className="btn btn-gold">
            <Plus size={17} />
            Transaksi Baru
          </Link>
        }
      />

      <div className="stat-grid">
        <StatCard
          icon={Wallet}
          label="Penjualan Hari Ini"
          value={formatRupiah(todayRevenue)}
          hint={revenueDelta === null ? 'Belum ada penjualan kemarin' : undefined}
          trend={
            revenueDelta !== null
              ? {
                  label: `${revenueDelta >= 0 ? '+' : ''}${revenueDelta.toFixed(0)}% vs kemarin`,
                  tone: revenueDelta >= 0 ? 'up' : 'down'
                }
              : null
          }
          tone="gold"
        />
        <StatCard
          icon={ReceiptText}
          label="Transaksi Hari Ini"
          value={todayOrders.length}
          hint={`${todayItems} item terjual`}
          tone="green"
        />
        <StatCard
          icon={ShoppingBag}
          label="Rata-rata Transaksi"
          value={formatRupiah(averageTransaction)}
          hint="Nilai keranjang per transaksi"
          tone="blue"
        />
        <StatCard
          icon={TriangleAlert}
          label="Stok Menipis"
          value={lowStockProducts.length}
          hint={`Sisa ≤ ${LOW_STOCK_THRESHOLD} unit`}
          tone="amber"
        />
      </div>

      <div className="dashboard-grid dashboard-grid--main">
        <section className="card chart-card">
          <div className="card-heading">
            <div>
              <h2>Penjualan 7 Hari Terakhir</h2>
              <p>Total {formatRupiah(weekData.weekTotal)} dari transaksi selesai</p>
            </div>
            <Badge variant="gold">7 hari</Badge>
          </div>

          <div className="bar-chart">
            {weekData.days.map((day) => (
              <div className="bar-col" key={day.key}>
                <span className="bar-value">
                  {day.total > 0 ? formatCompactRupiah(day.total) : ''}
                </span>
                <div
                  className="bar-track"
                  title={`${day.label} ${day.dateNumber}: ${formatRupiah(day.total)} (${day.count} transaksi)`}
                >
                  <div
                    className={`bar-fill ${day.total === 0 ? 'is-empty' : ''} ${
                      day.key === todayKey ? 'is-today' : ''
                    }`}
                    style={{ height: `${Math.max(4, (day.total / weekData.max) * 100)}%` }}
                  />
                </div>
                <span className="bar-day">{day.label}</span>
                <span className="bar-date">{day.dateNumber}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="card top-products-card">
          <div className="card-heading">
            <div>
              <h2>Produk Terlaris</h2>
              <p>Berdasarkan jumlah item terjual</p>
            </div>
            <span className="card-heading-icon">
              <Coffee size={18} />
            </span>
          </div>

          {topProducts.length === 0 ? (
            <EmptyState
              icon={Coffee}
              title="Belum ada penjualan"
              description="Produk terlaris muncul setelah ada transaksi selesai."
            />
          ) : (
            <div className="top-list">
              {topProducts.map((product, index) => (
                <div className="top-item" key={product.id}>
                  <span className="top-rank">{index + 1}</span>
                  <div className="top-info">
                    <div className="top-name-row">
                      <strong>{product.name}</strong>
                      <span>{product.qty} terjual</span>
                    </div>
                    <div className="progress">
                      <span style={{ width: `${(product.qty / topQty) * 100}%` }} />
                    </div>
                    <span className="top-revenue">{formatRupiah(product.revenue)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <div className="dashboard-grid dashboard-grid--bottom">
        <section className="card recent-card">
          <div className="card-heading">
            <div>
              <h2>Transaksi Terbaru</h2>
              <p>6 transaksi terakhir di kasir</p>
            </div>
            <Link to="/transactions" className="card-link">
              Lihat semua
              <ArrowRight size={15} />
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <EmptyState
              icon={ReceiptText}
              title="Belum ada transaksi"
              description="Mulai transaksi pertama dari halaman kasir."
              action={
                <Link to="/pos" className="btn btn-gold btn-sm">
                  <Plus size={15} />
                  Buka Kasir
                </Link>
              }
            />
          ) : (
            <div className="recent-list">
              {recentOrders.map((order) => (
                <div className="recent-item" key={order.id}>
                  <span
                    className={`recent-icon ${
                      order.status === 'Selesai' ? 'is-success' : 'is-danger'
                    }`}
                  >
                    <ReceiptText size={16} />
                  </span>
                  <div className="recent-main">
                    <strong>{order.id}</strong>
                    <span>
                      {order.customerName || 'Walk-in'} &bull; {getOrderTypeLabel(order.orderType)}
                    </span>
                  </div>
                  <div className="recent-meta">
                    <strong>{formatRupiah(order.total)}</strong>
                    <span>{formatTime(order.createdAt)}</span>
                  </div>
                  <Badge variant={order.status === 'Selesai' ? 'success' : 'danger'} dot>
                    {order.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </section>

        <div className="dashboard-stack">
          <section className="card breakdown-card">
            <div className="card-heading">
              <div>
                <h2>Metode Pembayaran</h2>
                <p>Komposisi pembayaran hari ini</p>
              </div>
            </div>

            {todayRevenue === 0 ? (
              <div className="inline-empty">
                <CheckCircle2 size={18} />
                Belum ada pembayaran hari ini.
              </div>
            ) : (
              <div className="breakdown-list">
                {paymentBreakdown.map((method) => {
                  const Icon = PAYMENT_ICONS[method.value] || Banknote;
                  return (
                    <div className="breakdown-item" key={method.value}>
                      <div className="breakdown-top">
                        <span className="breakdown-label">
                          <Icon size={16} />
                          {method.label}
                          <small>{method.count} transaksi</small>
                        </span>
                        <strong>{formatRupiah(method.total)}</strong>
                      </div>
                      <div className="progress progress--soft">
                        <span style={{ width: `${(method.total / todayRevenue) * 100}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <section className="card low-stock-card">
            <div className="card-heading">
              <div>
                <h2>Stok Menipis</h2>
                <p>Prioritas restock hari ini</p>
              </div>
              <span className="card-heading-icon card-heading-icon--warning">
                <TriangleAlert size={18} />
              </span>
            </div>

            {lowStockProducts.length === 0 ? (
              <div className="inline-empty">
                <CheckCircle2 size={18} />
                Semua stok dalam kondisi aman.
              </div>
            ) : (
              <div className="stock-list">
                {lowStockProducts.slice(0, 4).map((product) => (
                  <div className="stock-item" key={product.id}>
                    <img src={resolveAssetUrl(product.image)} alt={product.name} onError={handleImageError} />
                    <div className="stock-main">
                      <strong>{product.name}</strong>
                      <span>{product.category}</span>
                    </div>
                    <Badge variant={product.stock <= 0 ? 'danger' : 'warning'}>
                      {product.stock <= 0 ? 'Habis' : `${product.stock} unit`}
                    </Badge>
                  </div>
                ))}
              </div>
            )}

            {isAdmin && (
              <Link to="/products" className="card-link card-link--footer">
                Kelola stok produk
                <ArrowRight size={15} />
              </Link>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
