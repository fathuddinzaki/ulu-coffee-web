import React from 'react';
import { ToastProvider } from '../components/ui/ToastProvider';
import { AuthProvider } from '../features/auth/AuthContext';
import { ProductsProvider } from '../features/products/ProductsContext';
import { OrdersProvider } from '../features/orders/OrdersContext';

export function AppProviders({ children }) {
  return (
    <ToastProvider>
      <AuthProvider>
        <ProductsProvider>
          <OrdersProvider>{children}</OrdersProvider>
        </ProductsProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
