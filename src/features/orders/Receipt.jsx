import React from 'react';
import { Coffee } from 'lucide-react';
import { formatDateTime, formatRupiah } from '../../lib/format';
import { getOrderTypeLabel, STORE } from '../../lib/constants';

const buildBarcode = (orderId = 'ULU') =>
  Array.from({ length: 42 }, (_, index) => {
    const charCode = orderId.charCodeAt(index % orderId.length);
    return {
      width: (charCode % 3) + 1,
      height: (charCode + index) % 4 === 0 ? 24 : 34
    };
  });

export function Receipt({ order }) {
  if (!order) return null;

  const items = order.items || [];
  const barcode = buildBarcode(order.id);

  return (
    <div className="receipt-print">
      <div className="receipt-header">
        <div className="receipt-logo">
          <Coffee size={20} />
        </div>
        <h2>{STORE.name}</h2>
        <p>{STORE.tagline}</p>
        <p>{STORE.address}</p>
        <p>{STORE.phone}</p>
      </div>

      <div className="receipt-divider" />

      <div className="receipt-meta">
        <div>
          <span>No. Transaksi</span>
          <span>{order.id}</span>
        </div>
        <div>
          <span>Waktu</span>
          <span>{formatDateTime(order.createdAt)}</span>
        </div>
        <div>
          <span>Kasir</span>
          <span>{order.cashierName}</span>
        </div>
        <div>
          <span>Tipe</span>
          <span>{getOrderTypeLabel(order.orderType)}</span>
        </div>
        {order.orderType === 'dine-in' && (
          <div>
            <span>Meja</span>
            <span>{order.tableNumber || '-'}</span>
          </div>
        )}
        {order.customerName && (
          <div>
            <span>Pelanggan</span>
            <span>{order.customerName}</span>
          </div>
        )}
      </div>

      <div className="receipt-divider" />

      <div className="receipt-items">
        {items.map((item, index) => (
          <div className="receipt-item" key={`${item.id}-${index}`}>
            <div className="receipt-item-name">{item.name}</div>
            <div className="receipt-item-line">
              <span>
                {item.qty} x {formatRupiah(item.price)}
              </span>
              <span>{formatRupiah(item.price * item.qty)}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="receipt-divider" />

      <div className="receipt-row">
        <span>Subtotal</span>
        <span>{formatRupiah(order.subtotal)}</span>
      </div>
      {order.discount > 0 && (
        <div className="receipt-row">
          <span>Diskon</span>
          <span>-{formatRupiah(order.discount)}</span>
        </div>
      )}
      <div className="receipt-row receipt-total">
        <span>TOTAL</span>
        <span>{formatRupiah(order.total)}</span>
      </div>
      <div className="receipt-row">
        <span>{order.paymentMethod}</span>
        <span>{formatRupiah(order.paidAmount)}</span>
      </div>
      {order.change > 0 && (
        <div className="receipt-row">
          <span>Kembalian</span>
          <span>{formatRupiah(order.change)}</span>
        </div>
      )}

      <div className="receipt-divider" />

      {order.status === 'Dibatalkan' && <div className="receipt-cancelled">TRANSAKSI DIBATALKAN</div>}

      <div className="receipt-thanks">
        <p>Terima kasih atas kunjungan Anda!</p>
        <p>Selamat menikmati sajian kami.</p>
      </div>

      <div className="receipt-barcode" aria-hidden="true">
        {barcode.map((bar, index) => (
          <span key={index} style={{ width: `${bar.width}px`, height: `${bar.height}px` }} />
        ))}
      </div>
      <p className="receipt-code">{order.id}</p>
    </div>
  );
}
