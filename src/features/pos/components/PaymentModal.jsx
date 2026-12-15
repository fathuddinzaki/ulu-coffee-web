import React, { useEffect, useMemo, useState } from 'react';
import { Banknote, CheckCircle2, CreditCard, QrCode } from 'lucide-react';
import { Modal } from '../../../components/ui/Modal';
import { PAYMENT_METHODS, getOrderTypeLabel } from '../../../lib/constants';
import { formatRupiah } from '../../../lib/format';

const METHOD_ICONS = {
  Tunai: Banknote,
  QRIS: QrCode,
  Debit: CreditCard
};

export function PaymentModal({
  open,
  total,
  itemCount,
  orderType,
  tableNumber,
  onClose,
  onConfirm
}) {
  const [method, setMethod] = useState('Tunai');
  const [cashInput, setCashInput] = useState('');

  useEffect(() => {
    if (open) {
      setMethod('Tunai');
      setCashInput('');
    }
  }, [open]);

  const cash = Number(cashInput) || 0;
  const isCash = method === 'Tunai';
  const shortfall = Math.max(0, total - cash);
  const change = Math.max(0, cash - total);
  const canSubmit = !isCash || cash >= total;

  const cashSuggestions = useMemo(() => {
    if (!open) return [];
    const raw = [
      total,
      Math.ceil(total / 5000) * 5000,
      Math.ceil(total / 10000) * 10000,
      Math.ceil(total / 50000) * 50000,
      100000,
      200000
    ];
    return [...new Set(raw)].filter((value) => value >= total).sort((a, b) => a - b).slice(0, 4);
  }, [open, total]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!canSubmit) return;

    const paidAmount = isCash ? cash : total;
    onConfirm({
      paymentMethod: method,
      paidAmount,
      change: isCash ? Math.max(0, cash - total) : 0
    });
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Pembayaran"
      subtitle="Pilih metode pembayaran lalu selesaikan transaksi"
      size="md"
      footer={
        <>
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Batal
          </button>
          <button
            type="submit"
            form="payment-form"
            className="btn btn-gold"
            disabled={!canSubmit}
          >
            <CheckCircle2 size={17} />
            Selesaikan Pembayaran
          </button>
        </>
      }
    >
      <form id="payment-form" className="payment-layout" onSubmit={handleSubmit}>
        <div className="payment-total-box">
          <span>Total Tagihan</span>
          <strong>{formatRupiah(total)}</strong>
          <small>
            {itemCount} item &bull; {getOrderTypeLabel(orderType)}
            {orderType === 'dine-in' && tableNumber ? ` \u2022 Meja ${tableNumber}` : ''}
          </small>
        </div>

        <div className="payment-section">
          <span className="payment-section-label">Metode Pembayaran</span>
          <div className="payment-methods">
            {PAYMENT_METHODS.map((payment) => {
              const Icon = METHOD_ICONS[payment.value] || Banknote;
              return (
                <button
                  key={payment.value}
                  type="button"
                  className={`payment-method ${method === payment.value ? 'active' : ''}`}
                  onClick={() => setMethod(payment.value)}
                >
                  <Icon size={20} />
                  <strong>{payment.label}</strong>
                  <span>{payment.description}</span>
                </button>
              );
            })}
          </div>
        </div>

        {isCash ? (
          <div className="payment-section">
            <label className="payment-section-label" htmlFor="cash-received">
              Uang Diterima
            </label>
            <div className="cash-input">
              <span>Rp</span>
              <input
                id="cash-received"
                type="number"
                min="0"
                inputMode="numeric"
                value={cashInput}
                onChange={(event) => setCashInput(event.target.value)}
                placeholder="0"
                autoFocus
              />
            </div>

            <div className="quick-cash">
              {cashSuggestions.map((value) => (
                <button
                  key={value}
                  type="button"
                  className={cash === value ? 'active' : ''}
                  onClick={() => setCashInput(String(value))}
                >
                  {value === total ? 'Uang Pas' : formatRupiah(value)}
                </button>
              ))}
            </div>

            <div
              className={`change-box ${
                cashInput === ''
                  ? ''
                  : shortfall > 0
                  ? 'is-error'
                  : 'is-success'
              }`}
            >
              <span>{shortfall > 0 && cashInput !== '' ? 'Kurang' : 'Kembalian'}</span>
              <strong>
                {formatRupiah(cashInput === '' ? 0 : shortfall > 0 ? shortfall : change)}
              </strong>
            </div>
          </div>
        ) : (
          <div className="payment-note">
            {method === 'QRIS' ? <QrCode size={19} /> : <CreditCard size={19} />}
            <span>
              Pastikan pembayaran {method} sebesar <strong>{formatRupiah(total)}</strong> sudah
              diterima sebelum menyelesaikan transaksi.
            </span>
          </div>
        )}
      </form>
    </Modal>
  );
}
