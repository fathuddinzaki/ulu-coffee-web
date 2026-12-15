import React from 'react';
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Trash2,
  Utensils,
  X
} from 'lucide-react';
import { formatRupiah } from '../../../lib/format';
import { handleImageError, resolveAssetUrl } from '../../../lib/image';

export function CartPanel({
  cart,
  subtotal,
  discount,
  discountInput,
  total,
  itemCount,
  orderType,
  tableNumber,
  customerName,
  mobileOpen,
  onOrderTypeChange,
  onTableNumberChange,
  onCustomerNameChange,
  onDiscountChange,
  onUpdateQty,
  onRemove,
  onClear,
  onCheckout,
  onCloseMobile
}) {
  const isEmpty = cart.length === 0;

  return (
    <aside className={`pos-cart card ${mobileOpen ? 'is-open' : ''}`} aria-label="Keranjang pesanan">
      <div className="pos-cart-header">
        <div>
          <h2>Pesanan</h2>
          <p>{itemCount} item dalam keranjang</p>
        </div>
        <div className="pos-cart-header-actions">
          {!isEmpty && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={onClear}>
              <Trash2 size={15} />
              Kosongkan
            </button>
          )}
          <button
            type="button"
            className="btn btn-ghost btn-icon pos-cart-close"
            onClick={onCloseMobile}
            aria-label="Tutup keranjang"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <div className="pos-cart-body">
        <div className="order-type-toggle" role="group" aria-label="Tipe pesanan">
          <button
            type="button"
            className={orderType === 'dine-in' ? 'active' : ''}
            onClick={() => onOrderTypeChange('dine-in')}
          >
            <Utensils size={15} />
            Dine-in
          </button>
          <button
            type="button"
            className={orderType === 'takeaway' ? 'active' : ''}
            onClick={() => onOrderTypeChange('takeaway')}
          >
            <ShoppingBag size={15} />
            Takeaway
          </button>
        </div>

        <div className={`cart-meta-fields ${orderType === 'takeaway' ? 'is-single' : ''}`}>
          {orderType === 'dine-in' && (
            <div className="field">
              <label htmlFor="pos-table">Nomor Meja</label>
              <input
                id="pos-table"
                type="text"
                value={tableNumber}
                onChange={(event) => onTableNumberChange(event.target.value)}
                placeholder="01"
                maxLength={8}
              />
            </div>
          )}
          <div className="field">
            <label htmlFor="pos-customer">
              Nama Pelanggan <span className="field-optional">opsional</span>
            </label>
            <input
              id="pos-customer"
              type="text"
              value={customerName}
              onChange={(event) => onCustomerNameChange(event.target.value)}
              placeholder="Walk-in"
              maxLength={40}
            />
          </div>
        </div>

        {isEmpty ? (
          <div className="cart-empty">
            <div className="cart-empty-icon">
              <ShoppingCart size={24} />
            </div>
            <h3>Belum ada item</h3>
            <p>Klik menu di katalog untuk menambahkan pesanan ke struk.</p>
          </div>
        ) : (
          <div className="pos-cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img
                  src={resolveAssetUrl(item.image)}
                  alt={item.name}
                  className="cart-item-img"
                  onError={handleImageError}
                />
                <div className="cart-item-info">
                  <div className="cart-item-top">
                    <span className="cart-item-name">{item.name}</span>
                    <button
                      type="button"
                      className="cart-item-remove"
                      onClick={() => onRemove(item.id)}
                      aria-label={`Hapus ${item.name}`}
                    >
                      <X size={14} />
                    </button>
                  </div>
                  <span className="cart-item-price">{formatRupiah(item.price)}</span>
                  <div className="cart-item-bottom">
                    <div className="qty-stepper">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, item.qty - 1)}
                        aria-label={`Kurangi ${item.name}`}
                      >
                        <Minus size={14} />
                      </button>
                      <span>{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, item.qty + 1)}
                        aria-label={`Tambah ${item.name}`}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <strong className="cart-item-subtotal">{formatRupiah(item.price * item.qty)}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="pos-cart-footer">
        <div className="summary-row">
          <span>Subtotal</span>
          <span>{formatRupiah(subtotal)}</span>
        </div>

        <div className="summary-row summary-row--discount">
          <label htmlFor="pos-discount">Diskon</label>
          <div className="discount-input">
            <span>Rp</span>
            <input
              id="pos-discount"
              type="number"
              min="0"
              max={subtotal}
              inputMode="numeric"
              value={discountInput}
              onChange={(event) => onDiscountChange(event.target.value)}
              placeholder="0"
              disabled={isEmpty}
            />
          </div>
        </div>

        {discount > 0 && (
          <div className="summary-row summary-row--muted">
            <span>Potongan</span>
            <span>-{formatRupiah(discount)}</span>
          </div>
        )}

        <div className="summary-row summary-row--total">
          <span>Total</span>
          <strong>{formatRupiah(total)}</strong>
        </div>

        <button
          type="button"
          className="btn btn-gold btn-lg pay-button"
          onClick={onCheckout}
          disabled={isEmpty}
        >
          <span>Bayar Sekarang</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </aside>
  );
}
