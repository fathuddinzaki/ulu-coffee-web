import React, { useMemo, useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { useProducts } from '../products/ProductsContext';
import { useOrders } from '../orders/OrdersContext';
import { useToast } from '../../components/ui/ToastProvider';
import { ProductCatalog } from './components/ProductCatalog';
import { CartPanel } from './components/CartPanel';
import { PaymentModal } from './components/PaymentModal';
import { ReceiptModal } from '../orders/ReceiptModal';
import { formatRupiah } from '../../lib/format';

export function PosPage() {
  const { user } = useAuth();
  const { products, reduceStock } = useProducts();
  const { placeOrder } = useOrders();
  const toast = useToast();

  const [cart, setCart] = useState([]);
  const [orderType, setOrderType] = useState('dine-in');
  const [tableNumber, setTableNumber] = useState('01');
  const [customerName, setCustomerName] = useState('');
  const [discountInput, setDiscountInput] = useState('');
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [receiptOrder, setReceiptOrder] = useState(null);
  const [mobileCartOpen, setMobileCartOpen] = useState(false);

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );
  const discount = Math.min(Math.max(Number(discountInput) || 0, 0), subtotal);
  const total = Math.max(0, subtotal - discount);
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    const nextQty = (existing?.qty || 0) + 1;

    if (nextQty > product.stock) {
      toast.error(`Stok ${product.name} hanya tersisa ${product.stock}`);
      return;
    }

    if (existing) {
      setCart(cart.map((item) => (item.id === product.id ? { ...item, qty: nextQty } : item)));
      return;
    }

    setCart([
      ...cart,
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        stock: product.stock,
        qty: 1
      }
    ]);
  };

  const updateQty = (id, nextQty) => {
    const item = cart.find((entry) => entry.id === id);
    if (!item) return;

    if (nextQty <= 0) {
      setCart(cart.filter((entry) => entry.id !== id));
      return;
    }

    const freshProduct = products.find((product) => product.id === id);
    const maxStock = freshProduct ? freshProduct.stock : item.stock;

    if (nextQty > maxStock) {
      toast.error(`Stok ${item.name} hanya tersisa ${maxStock}`);
      return;
    }

    setCart(cart.map((entry) => (entry.id === id ? { ...entry, qty: nextQty } : entry)));
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
    setDiscountInput('');
    setCustomerName('');
  };

  const handleOpenPayment = () => {
    if (cart.length === 0) return;

    if (orderType === 'dine-in' && !tableNumber.trim()) {
      toast.error('Nomor meja wajib diisi untuk pesanan Dine-in');
      return;
    }

    setMobileCartOpen(false);
    setPaymentOpen(true);
  };

  const handleConfirmPayment = (payment) => {
    for (const item of cart) {
      const product = products.find((entry) => entry.id === item.id);
      if (!product || product.stock < item.qty) {
        toast.error(`Stok ${item.name} tidak mencukupi. Sisa ${product?.stock ?? 0}`);
        return false;
      }
    }

    const order = placeOrder({
      cashierName: user?.name || 'Kasir',
      orderType,
      tableNumber: orderType === 'dine-in' ? tableNumber.trim() : '',
      customerName: customerName.trim(),
      items: cart.map(({ id, name, price, qty, image }) => ({ id, name, price, qty, image })),
      subtotal,
      discount,
      total,
      paymentMethod: payment.paymentMethod,
      paidAmount: payment.paidAmount,
      change: payment.change
    });

    reduceStock(cart);
    setPaymentOpen(false);
    setReceiptOrder(order);
    setCart([]);
    setDiscountInput('');
    setCustomerName('');
    toast.success('Transaksi berhasil disimpan');
    return true;
  };

  return (
    <div className="pos-page">
      <div className="pos-layout">
        <ProductCatalog products={products} cart={cart} onAdd={addToCart} />

        <CartPanel
          cart={cart}
          subtotal={subtotal}
          discount={discount}
          discountInput={discountInput}
          total={total}
          itemCount={itemCount}
          orderType={orderType}
          tableNumber={tableNumber}
          customerName={customerName}
          mobileOpen={mobileCartOpen}
          onOrderTypeChange={setOrderType}
          onTableNumberChange={setTableNumber}
          onCustomerNameChange={setCustomerName}
          onDiscountChange={setDiscountInput}
          onUpdateQty={updateQty}
          onRemove={removeItem}
          onClear={clearCart}
          onCheckout={handleOpenPayment}
          onCloseMobile={() => setMobileCartOpen(false)}
        />
      </div>

      <button
        type="button"
        className={`pos-cart-backdrop ${mobileCartOpen ? 'is-open' : ''}`}
        onClick={() => setMobileCartOpen(false)}
        aria-label="Tutup panel pesanan"
      />

      <div className="pos-mobile-bar">
        <button type="button" className="pos-mobile-cart" onClick={() => setMobileCartOpen(true)}>
          <span className="pos-mobile-icon">
            <ShoppingCart size={19} />
            {itemCount > 0 && <b>{itemCount}</b>}
          </span>
          <span className="pos-mobile-text">
            <small>Total Pesanan</small>
            <strong>{formatRupiah(total)}</strong>
          </span>
          <span className="btn btn-gold btn-sm">Lihat Pesanan</span>
        </button>
      </div>

      <PaymentModal
        open={paymentOpen}
        total={total}
        itemCount={itemCount}
        orderType={orderType}
        tableNumber={tableNumber}
        onClose={() => setPaymentOpen(false)}
        onConfirm={handleConfirmPayment}
      />

      <ReceiptModal
        order={receiptOrder}
        open={Boolean(receiptOrder)}
        onClose={() => setReceiptOrder(null)}
      />
    </div>
  );
}
