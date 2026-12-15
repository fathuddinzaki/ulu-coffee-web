import React, { createContext, useContext, useMemo } from 'react';
import { createSeedOrders } from '../../data/seedOrders';
import { usePersistentState } from '../../lib/storage';

const OrdersContext = createContext(null);
const ORDERS_KEY = 'ulu_pos_orders';

const generateOrderId = () => {
  const now = new Date();
  const datePart = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate()
  ).padStart(2, '0')}`;
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `TRX-${datePart}-${randomPart}`;
};

export function OrdersProvider({ children }) {
  const [orders, setOrders] = usePersistentState(ORDERS_KEY, createSeedOrders);

  const placeOrder = (payload) => {
    const order = {
      id: generateOrderId(),
      createdAt: new Date().toISOString(),
      status: 'Selesai',
      ...payload
    };

    setOrders((prev) => [order, ...prev]);
    return order;
  };

  const cancelOrder = (orderId) => {
    const target = orders.find((order) => order.id === orderId);
    if (!target) return null;

    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: 'Dibatalkan' } : order
      )
    );

    return { ...target, status: 'Dibatalkan' };
  };

  const value = useMemo(
    () => ({
      orders,
      placeOrder,
      cancelOrder
    }),
    [orders]
  );

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

export function useOrders() {
  const context = useContext(OrdersContext);
  if (!context) {
    throw new Error('useOrders harus digunakan di dalam OrdersProvider');
  }
  return context;
}
