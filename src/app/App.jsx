import React from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProviders } from './AppProviders';
import { AppLayout } from '../components/layout/AppLayout';
import { AdminRoute } from '../features/auth/AdminRoute';
import { LoginPage } from '../features/auth/LoginPage';
import { ProtectedRoute } from '../features/auth/ProtectedRoute';
import { DashboardPage } from '../features/dashboard/DashboardPage';
import { OrdersPage } from '../features/orders/OrdersPage';
import { PosPage } from '../features/pos/PosPage';
import { ProductsPage } from '../features/products/ProductsPage';

export function App() {
  return (
    <AppProviders>
      <HashRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route index element={<Navigate to="/pos" replace />} />
              <Route path="/pos" element={<PosPage />} />
              <Route path="/transactions" element={<OrdersPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />

              <Route element={<AdminRoute />}>
                <Route path="/products" element={<ProductsPage />} />
              </Route>
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </AppProviders>
  );
}

export default App;
