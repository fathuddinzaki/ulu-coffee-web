import React from 'react';
import { ShoppingCart } from 'lucide-react';

/**
 * Floating shopping cart icon and quantity badge rendered over a product image
 * when that product has been added to a cart.
 */
export const CartImageBadge = ({
  qty,
  position = 'top-right',
  compact = false,
  onClick,
  style,
  title = 'Produk ada di keranjang'
}) => {
  if (!qty || qty <= 0) return null;

  const positionClass =
    position === 'top-left' ? 'product-cart-badge--left' : 'product-cart-badge--right';
  const sizeClass = compact ? 'product-cart-badge--compact' : '';

  const content = (
    <>
      <ShoppingCart size={compact ? 13 : 15} strokeWidth={2.3} />
      <span>{qty}</span>
    </>
  );

  if (onClick) {
    return (
      <button
        key={qty}
        type="button"
        onClick={onClick}
        title={title}
        aria-label={`${title} (${qty})`}
        style={style}
        className={`product-cart-badge product-cart-badge--clickable ${positionClass} ${sizeClass}`}
      >
        {content}
      </button>
    );
  }

  return (
    <span
      key={qty}
      title={title}
      aria-label={`${title} (${qty})`}
      style={style}
      className={`product-cart-badge ${positionClass} ${sizeClass}`}
    >
      {content}
    </span>
  );
};
