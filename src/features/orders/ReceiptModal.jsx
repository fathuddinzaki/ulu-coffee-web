import React from 'react';
import { CheckCircle2, Printer } from 'lucide-react';
import { Modal } from '../../components/ui/Modal';
import { Receipt } from './Receipt';
import { formatRupiah } from '../../lib/format';

export function ReceiptModal({ order, open, onClose, closeLabel = 'Transaksi Baru' }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Transaksi Berhasil"
      subtitle="Struk siap dicetak atau disimpan"
      size="sm"
      footer={
        <>
          <button type="button" className="btn btn-outline" onClick={onClose}>
            {closeLabel}
          </button>
          <button type="button" className="btn btn-gold" onClick={() => window.print()}>
            <Printer size={17} />
            Cetak Struk
          </button>
        </>
      }
    >
      {order && order.status !== 'Dibatalkan' && (
        <div className="receipt-success no-print">
          <span className="receipt-success-icon">
            <CheckCircle2 size={24} />
          </span>
          <div>
            <strong>Pembayaran berhasil diterima</strong>
            <p>
              Total {formatRupiah(order.total)} &bull; {order.paymentMethod}
            </p>
          </div>
        </div>
      )}

      <div className="receipt-scroll">
        <Receipt order={order} />
      </div>
    </Modal>
  );
}
