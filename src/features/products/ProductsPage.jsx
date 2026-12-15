import React, { useMemo, useState } from 'react';
import { Package, PackageOpen, Pencil, Plus, Trash2, TriangleAlert, Wallet } from 'lucide-react';
import { useProducts } from './ProductsContext';
import { useToast } from '../../components/ui/ToastProvider';
import { PageHeader } from '../../components/ui/PageHeader';
import { SearchInput } from '../../components/ui/SearchInput';
import { StatCard } from '../../components/ui/StatCard';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { ProductFormModal } from './ProductFormModal';
import { PRODUCT_CATEGORIES } from '../../data/products';
import { LOW_STOCK_THRESHOLD } from '../../lib/constants';
import { formatRupiah } from '../../lib/format';
import { handleImageError, resolveAssetUrl } from '../../lib/image';

const STOCK_FILTERS = [
  { value: 'all', label: 'Semua stok' },
  { value: 'safe', label: 'Stok aman' },
  { value: 'low', label: 'Stok menipis' },
  { value: 'out', label: 'Stok habis' }
];

const getStockStatus = (stock) => {
  if (stock <= 0) return { label: 'Habis', variant: 'danger' };
  if (stock <= LOW_STOCK_THRESHOLD) return { label: 'Menipis', variant: 'warning' };
  return { label: 'Tersedia', variant: 'success' };
};

export function ProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const toast = useToast();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Semua');
  const [stockFilter, setStockFilter] = useState('all');
  const [formModal, setFormModal] = useState({ open: false, mode: 'add', product: null });
  const [deleteTarget, setDeleteTarget] = useState(null);

  const lowStockCount = products.filter(
    (product) => product.stock > 0 && product.stock <= LOW_STOCK_THRESHOLD
  ).length;
  const outOfStockCount = products.filter((product) => product.stock <= 0).length;
  const inventoryValue = products.reduce((sum, product) => sum + product.price * product.stock, 0);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchCategory = category === 'Semua' || product.category === category;
      const matchStock =
        stockFilter === 'all' ||
        (stockFilter === 'safe' && product.stock > LOW_STOCK_THRESHOLD) ||
        (stockFilter === 'low' &&
          product.stock > 0 &&
          product.stock <= LOW_STOCK_THRESHOLD) ||
        (stockFilter === 'out' && product.stock <= 0);
      const matchSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.sku?.toLowerCase().includes(query);

      return matchCategory && matchStock && matchSearch;
    });
  }, [products, search, category, stockFilter]);

  const openAddModal = () => setFormModal({ open: true, mode: 'add', product: null });
  const openEditModal = (product) => setFormModal({ open: true, mode: 'edit', product });
  const closeFormModal = () => setFormModal({ open: false, mode: 'add', product: null });

  const handleSubmit = (data) => {
    if (formModal.mode === 'edit' && formModal.product) {
      updateProduct(formModal.product.id, data);
      toast.success(`${data.name} berhasil diperbarui`);
    } else {
      addProduct(data);
      toast.success(`${data.name} berhasil ditambahkan ke katalog`);
    }
    closeFormModal();
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    deleteProduct(deleteTarget.id);
    toast.success(`${deleteTarget.name} dihapus dari katalog`);
    setDeleteTarget(null);
  };

  return (
    <div className="page-stack">
      <PageHeader
        title="Manajemen Produk"
        description="Kelola menu, harga, dan stok yang tersedia di kasir."
        actions={
          <button type="button" className="btn btn-gold" onClick={openAddModal}>
            <Plus size={17} />
            Tambah Produk
          </button>
        }
      />

      <div className="stat-grid">
        <StatCard
          icon={Package}
          label="Total Produk"
          value={products.length}
          hint={`${PRODUCT_CATEGORIES.length} kategori menu`}
          tone="gold"
        />
        <StatCard
          icon={Wallet}
          label="Nilai Inventaris"
          value={formatRupiah(inventoryValue)}
          hint="Estimasi harga jual × stok"
          tone="green"
        />
        <StatCard
          icon={TriangleAlert}
          label="Stok Menipis"
          value={lowStockCount}
          hint={`Sisa ≤ ${LOW_STOCK_THRESHOLD} unit`}
          tone="amber"
        />
        <StatCard
          icon={PackageOpen}
          label="Stok Habis"
          value={outOfStockCount}
          hint="Perlu segera diisi ulang"
          tone="red"
        />
      </div>

      <div className="card toolbar-card">
        <div className="toolbar-row">
          <SearchInput
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Cari nama produk atau SKU..."
          />
          <select className="select" value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="Semua">Semua kategori</option>
            {PRODUCT_CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <select
            className="select"
            value={stockFilter}
            onChange={(event) => setStockFilter(event.target.value)}
          >
            {STOCK_FILTERS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="card table-card">
        <div className="table-card-header">
          <div>
            <h2>Katalog Produk</h2>
            <p>{filteredProducts.length} produk ditampilkan</p>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <EmptyState
            icon={PackageOpen}
            title="Produk tidak ditemukan"
            description="Ubah filter pencarian atau tambahkan produk baru ke katalog."
            action={
              <button type="button" className="btn btn-gold btn-sm" onClick={openAddModal}>
                <Plus size={15} />
                Tambah Produk
              </button>
            }
          />
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Produk</th>
                  <th>Kategori</th>
                  <th>Harga</th>
                  <th>Stok</th>
                  <th>Status</th>
                  <th className="table-actions-col">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => {
                  const status = getStockStatus(product.stock);

                  return (
                    <tr key={product.id}>
                      <td>
                        <div className="product-cell">
                          <img
                            src={resolveAssetUrl(product.image)}
                            alt={product.name}
                            className="product-cell-img"
                            onError={handleImageError}
                          />
                          <div>
                            <div className="table-primary">{product.name}</div>
                            <div className="table-secondary">{product.sku}</div>
                          </div>
                        </div>
                      </td>
                      <td>{product.category}</td>
                      <td className="table-amount">{formatRupiah(product.price)}</td>
                      <td>
                        <strong>{product.stock}</strong> unit
                      </td>
                      <td>
                        <Badge variant={status.variant} dot>
                          {status.label}
                        </Badge>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            type="button"
                            className="btn btn-ghost btn-icon"
                            title="Edit produk"
                            onClick={() => openEditModal(product)}
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            type="button"
                            className="btn btn-ghost btn-icon btn-icon-danger"
                            title="Hapus produk"
                            onClick={() => setDeleteTarget(product)}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ProductFormModal
        open={formModal.open}
        mode={formModal.mode}
        product={formModal.product}
        onClose={closeFormModal}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Produk"
        message={
          deleteTarget
            ? `Produk "${deleteTarget.name}" akan dihapus dari katalog kasir. Riwayat transaksi lama tetap tersimpan.`
            : ''
        }
        confirmLabel="Ya, Hapus"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
