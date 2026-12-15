import React, { useMemo, useState } from 'react';
import { PackageOpen, ScanLine } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../../../data/products';
import { SearchInput } from '../../../components/ui/SearchInput';
import { EmptyState } from '../../../components/ui/EmptyState';
import { formatRupiah } from '../../../lib/format';
import { LOW_STOCK_THRESHOLD } from '../../../lib/constants';
import { handleImageError, resolveAssetUrl } from '../../../lib/image';

export function ProductCatalog({ products, cart, onAdd }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Semua');

  const availableCategories = useMemo(
    () => ['Semua', ...PRODUCT_CATEGORIES.filter((item) => products.some((product) => product.category === item))],
    [products]
  );

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return products.filter((product) => {
      const matchCategory = category === 'Semua' || product.category === category;
      const matchSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.sku?.toLowerCase().includes(query);
      return matchCategory && matchSearch;
    });
  }, [products, category, search]);

  const getCartQty = (productId) => cart.find((item) => item.id === productId)?.qty || 0;

  return (
    <section className="pos-catalog card">
      <div className="pos-catalog-header">
        <div>
          <h2>Katalog Menu</h2>
          <p>{filteredProducts.length} menu ditampilkan</p>
        </div>
        <span className="pos-catalog-hint">
          <ScanLine size={15} />
          Klik menu untuk menambah
        </span>
      </div>

      <div className="pos-toolbar">
        <SearchInput
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Cari nama menu atau SKU..."
        />
      </div>

      <div className="filter-pills pos-categories" role="tablist" aria-label="Kategori menu">
        {availableCategories.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={category === item}
            className={`pill ${category === item ? 'active' : ''}`}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="pos-grid pos-grid--empty">
          <EmptyState
            icon={PackageOpen}
            title="Menu tidak ditemukan"
            description="Coba kata kunci lain atau pilih kategori yang berbeda."
          />
        </div>
      ) : (
        <div className="pos-grid">
          {filteredProducts.map((product) => {
            const qtyInCart = getCartQty(product.id);
            const isOut = product.stock <= 0;
            const isLow = product.stock > 0 && product.stock <= LOW_STOCK_THRESHOLD;

            return (
              <button
                key={product.id}
                type="button"
                className={`pos-product ${isOut ? 'is-out' : ''} ${qtyInCart > 0 ? 'in-cart' : ''}`}
                onClick={() => onAdd(product)}
                disabled={isOut}
              >
                <div className="pos-product-media">
                  <img src={resolveAssetUrl(product.image)} alt={product.name} onError={handleImageError} loading="lazy" />
                  {qtyInCart > 0 && <span className="pos-in-cart">{qtyInCart}</span>}
                  {isOut && <span className="pos-out-label">Habis</span>}
                </div>
                <div className="pos-product-body">
                  <span className="pos-product-name">{product.name}</span>
                  <span className="pos-product-category">{product.category}</span>
                  <div className="pos-product-bottom">
                    <span className="pos-product-price">{formatRupiah(product.price)}</span>
                    <span className={`pos-stock ${isLow ? 'is-low' : ''} ${isOut ? 'is-out' : ''}`}>
                      {isOut ? 'Stok habis' : `Stok ${product.stock}`}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
