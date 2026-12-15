import React from 'react';
import { Ban, Printer } from 'lucide-react';
import { Modal } from '../../components/ui/Modal';
import { Badge } from '../../components/ui/Badge';
import { formatDateTime, formatRupiah } from '../../lib/format';
import { getOrderTypeLabel } from '../../lib/constants';

export function OrderDetailModal({ order, open, onClose, onPrint, onRequestCancel, canCancel }) {
  if (!order) return null;

  const itemCount = order.items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Detail Transaksi"
      subtitle={order.id}
      size="lg"
      footer={
        <>
          {canCancel && (
            <button type="button" className="btn btn-danger-soft" onClick={onRequestCancel}>
              <Ban size={17} />
              Batalkan Transaksi
            </button>
          )}
          <span className="modal-footer-spacer" />
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Tutup
          </button>
          <button type="button" className="btn btn-gold" onClick={onPrint}>
            <Printer size={17} />
            Cetak Struk
          </button>
        </>
      }
    >
      <div className="order-detail-top">
        <div>
          <span className="detail-label">No. Transaksi</span>
          <strong className="detail-invoice">{order.id}</strong>
        </div>
        <Badge variant={order.status === 'Selesai' ? 'success' : 'danger'} dot>
          {order.status}
        </Badge>
      </div>

      <div className="detail-grid">
        <div className="detail-item">
          <span>Waktu</span>
          <strong>{formatDateTime(order.createdAt)}</strong>
        </div>
        <div className="detail-item">
          <span>Kasir</span>
          <strong>{order.cashierName}</strong>
        </div>
        <div className="detail-item">
          <span>Tipe Pesanan</span>
          <strong>{getOrderTypeLabel(order.orderType)}</strong>
        </div>
        <div className="detail-item">
          <span>Meja</span>
          <strong>{order.orderType === 'dine-in' ? order.tableNumber || '-' : '-'}</strong>
        </div>
        <div className="detail-item">
          <span>Pelanggan</span>
          <strong>{order.customerName || 'Walk-in'}</strong>
        </div>
        <div className="detail-item">
          <span>Metode Bayar</span>
          <strong>{order.paymentMethod}</strong>
        </div>
        <div className="detail-item">
          <span>Dibayar</span>
          <strong>{formatRupiah(order.paidAmount)}</strong>
        </div>
        <div className="detail-item">
          <span>Kembalian</span>
          <strong>{formatRupiah(order.change)}</strong>
        </div>
      </div>

      <div className="detail-section">
        <div className="detail-section-header">
          <h4>Rincian Pesanan</h4>
          <span>{itemCount} item</span>
        </div>

        <div className="detail-items">
          {order.items.map((item, index) => (
            <div className="detail-line" key={`${item.id}-${index}`}>
              <div className="detail-line-main">
                <span className="detail-line-qty">{item.qty}x</span>
                <div>
                  <strong>{item.name}</strong>
                  <span>{formatRupiah(item.price)} / item</span>
                </div>
              </div>
              <strong>{formatRupiah(item.price * item.qty)}</strong>
            </div>
          ))}
        </div>
      </div>

      <div className="detail-summary">
        <div>
          <span>Subtotal</span>
          <strong>{formatRupiah(order.subtotal)}</strong>
        </div>
        {order.discount > 0 && (
          <div>
            <span>Diskon</span>
            <strong>-{formatRupiah(order.discount)}</strong>
          </div>
        )}
        <div className="detail-summary-total">
          <span>Total</span>
          <strong>{formatRupiah(order.total)}</strong>
        </div>
      </div>
    </Modal>
  );
}
