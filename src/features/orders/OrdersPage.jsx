import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Plus, Printer, ReceiptText } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { useOrders } from './OrdersContext';
import { useProducts } from '../products/ProductsContext';
import { useToast } from '../../components/ui/ToastProvider';
import { PageHeader } from '../../components/ui/PageHeader';
import { SearchInput } from '../../components/ui/SearchInput';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { OrderDetailModal } from './OrderDetailModal';
import { ReceiptModal } from './ReceiptModal';
import { addDays, formatDateTime, formatRupiah, startOfDay } from '../../lib/format';
import { getOrderTypeLabel } from '../../lib/constants';

const STATUS_FILTERS = ['Semua', 'Selesai', 'Dibatalkan'];
const PERIOD_FILTERS = [
  { value: 'all', label: 'Semua waktu' },
  { value: 'today', label: 'Hari ini' },
  { value: '7d', label: '7 hari terakhir' },
  { value: '30d', label: '30 hari terakhir' }
];

export function OrdersPage() {
  const { orders, cancelOrder } = useOrders();
  const { restoreStock } = useProducts();
  const { isAdmin } = useAuth();
  const toast = useToast();

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('Semua');
  const [period, setPeriod] = useState('all');
  const [selectedId, setSelectedId] = useState(null);
  const [receiptId, setReceiptId] = useState(null);
  const [cancelId, setCancelId] = useState(null);

  const selectedOrder = orders.find((order) => order.id === selectedId) || null;
  const receiptOrder = orders.find((order) => order.id === receiptId) || null;
  const cancelTarget = orders.find((order) => order.id === cancelId) || null;

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();
    const now = new Date();
    const fromDate =
      period === 'today'
        ? startOfDay(now)
        : period === '7d'
        ? startOfDay(addDays(now, -6))
        : period === '30d'
        ? startOfDay(addDays(now, -29))
        : null;

    return [...orders]
      .filter((order) => {
        if (status !== 'Semua' && order.status !== status) return false;
        if (fromDate && new Date(order.createdAt) < fromDate) return false;
        if (!query) return true;

        return `${order.id} ${order.customerName || ''} ${order.cashierName} ${
          order.tableNumber || ''
        }`
          .toLowerCase()
          .includes(query);
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [orders, search, status, period]);

  const filteredRevenue = filteredOrders
    .filter((order) => order.status === 'Selesai')
    .reduce((sum, order) => sum + order.total, 0);

  const handleCancel = () => {
    if (!cancelTarget) return;

    cancelOrder(cancelTarget.id);
    restoreStock(cancelTarget.items);
    setCancelId(null);
    toast.success(`Transaksi ${cancelTarget.id} dibatalkan dan stok dikembalikan`);
  };

  const handlePrint = (order) => {
    setSelectedId(null);
    setReceiptId(order.id);
  };

  return (
    <div className="page-stack">
      <PageHeader
        title="Riwayat Transaksi"
        description="Semua pembayaran kasir tercatat otomatis beserta status dan struknya."
        actions={
          <Link to="/pos" className="btn btn-gold">
            <Plus size={17} />
            Transaksi Baru
          </Link>
        }
      />

      <div className="card toolbar-card">
        <div className="toolbar-row">
          <SearchInput
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Cari no. transaksi, pelanggan, atau kasir..."
          />
          <div className="filter-pills" role="tablist" aria-label="Filter status transaksi">
            {STATUS_FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={status === item}
                className={`pill ${status === item ? 'active' : ''}`}
                onClick={() => setStatus(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <select className="select" value={period} onChange={(event) => setPeriod(event.target.value)}>
            {PERIOD_FILTERS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="card table-card">
        <div className="table-card-header">
          <div>
            <h2>Daftar Transaksi</h2>
            <p>
              {filteredOrders.length} transaksi &bull; {formatRupiah(filteredRevenue)} pendapatan
            </p>
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <EmptyState
            icon={ReceiptText}
            title="Belum ada transaksi"
            description="Transaksi yang diproses di kasir akan muncul di sini."
            action={
              <Link to="/pos" className="btn btn-gold btn-sm">
                <Plus size={15} />
                Buka Kasir
              </Link>
            }
          />
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Transaksi</th>
                  <th>Pelanggan</th>
                  <th>Kasir</th>
                  <th>Item</th>
                  <th>Total</th>
                  <th>Metode</th>
                  <th>Status</th>
                  <th className="table-actions-col">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => {
                  const itemCount = order.items.reduce((sum, item) => sum + item.qty, 0);

                  return (
                    <tr key={order.id}>
                      <td>
                        <div className="table-primary">{order.id}</div>
                        <div className="table-secondary">{formatDateTime(order.createdAt)}</div>
                      </td>
                      <td>
                        <div className="table-primary">{order.customerName || 'Walk-in'}</div>
                        <div className="table-secondary">
                          {getOrderTypeLabel(order.orderType)}
                          {order.orderType === 'dine-in' && order.tableNumber
                            ? ` • Meja ${order.tableNumber}`
                            : ''}
                        </div>
                      </td>
                      <td>{order.cashierName}</td>
                      <td>{itemCount} item</td>
                      <td className="table-amount">{formatRupiah(order.total)}</td>
                      <td>{order.paymentMethod}</td>
                      <td>
                        <Badge variant={order.status === 'Selesai' ? 'success' : 'danger'} dot>
                          {order.status}
                        </Badge>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            type="button"
                            className="btn btn-ghost btn-icon"
                            title="Lihat detail"
                            onClick={() => setSelectedId(order.id)}
                          >
                            <Eye size={17} />
                          </button>
                          <button
                            type="button"
                            className="btn btn-ghost btn-icon"
                            title="Cetak struk"
                            onClick={() => handlePrint(order)}
                          >
                            <Printer size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <OrderDetailModal
        order={selectedOrder}
        open={Boolean(selectedOrder)}
        onClose={() => setSelectedId(null)}
        onPrint={() => handlePrint(selectedOrder)}
        canCancel={isAdmin && selectedOrder?.status === 'Selesai'}
        onRequestCancel={() => setCancelId(selectedOrder.id)}
      />

      <ReceiptModal
        order={receiptOrder}
        open={Boolean(receiptOrder)}
        onClose={() => setReceiptId(null)}
        closeLabel="Tutup"
      />

      <ConfirmDialog
        open={Boolean(cancelTarget)}
        title="Batalkan Transaksi"
        message={
          cancelTarget
            ? `Transaksi ${cancelTarget.id} sebesar ${formatRupiah(
                cancelTarget.total
              )} akan dibatalkan dan stok produk dikembalikan. Lanjutkan?`
            : ''
        }
        confirmLabel="Ya, Batalkan"
        onConfirm={handleCancel}
        onCancel={() => setCancelId(null)}
      />
    </div>
  );
}
