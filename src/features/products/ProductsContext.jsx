import React, { createContext, useContext, useMemo } from 'react';
import { initialProducts, CATEGORY_CODES } from '../../data/products';
import { usePersistentState } from '../../lib/storage';

const ProductsContext = createContext(null);
const PRODUCTS_KEY = 'ulu_pos_products';

const buildSku = (category, products) => {
  const code = CATEGORY_CODES[category] || 'PRD';
  const prefix = `ULU-${code}-`;
  let sequence = 1;

  while (products.some((product) => product.sku === `${prefix}${String(sequence).padStart(3, '0')}`)) {
    sequence += 1;
  }

  return `${prefix}${String(sequence).padStart(3, '0')}`;
};

export function ProductsProvider({ children }) {
  const [products, setProducts] = usePersistentState(PRODUCTS_KEY, initialProducts);

  const addProduct = (payload) => {
    const product = {
      id: Date.now(),
      sku: payload.sku || buildSku(payload.category, products),
      name: payload.name.trim(),
      category: payload.category,
      price: Number(payload.price),
      stock: Number(payload.stock),
      image: payload.image,
      description: payload.description?.trim() || ''
    };

    setProducts((prev) => [product, ...prev]);
    return product;
  };

  const updateProduct = (id, payload) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id
          ? {
              ...product,
              ...payload,
              name: payload.name.trim(),
              price: Number(payload.price),
              stock: Number(payload.stock),
              description: payload.description?.trim() || ''
            }
          : product
      )
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((product) => product.id !== id));
  };

  const adjustStock = (changes) => {
    setProducts((prev) =>
      prev.map((product) => {
        const change = changes.find((item) => item.id === product.id);
        if (!change) return product;
        return { ...product, stock: Math.max(0, product.stock + change.delta) };
      })
    );
  };

  const reduceStock = (items) => {
    adjustStock(items.map((item) => ({ id: item.id, delta: -item.qty })));
  };

  const restoreStock = (items) => {
    adjustStock(items.map((item) => ({ id: item.id, delta: item.qty })));
  };

  const value = useMemo(
    () => ({
      products,
      addProduct,
      updateProduct,
      deleteProduct,
      reduceStock,
      restoreStock
    }),
    [products]
  );

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
}

export function useProducts() {
  const context = useContext(ProductsContext);
  if (!context) {
    throw new Error('useProducts harus digunakan di dalam ProductsProvider');
  }
  return context;
}
