import React, { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { Modal } from '../../components/ui/Modal';
import { PRODUCT_CATEGORIES } from '../../data/products';
import { FALLBACK_IMAGE, LOW_STOCK_THRESHOLD } from '../../lib/constants';
import { formatRupiah } from '../../lib/format';
import { handleImageError, resolveAssetUrl } from '../../lib/image';

const EMPTY_FORM = {
  name: '',
  category: PRODUCT_CATEGORIES[0],
  price: '',
  stock: '',
  image: '',
  description: ''
};

export function ProductFormModal({ open, mode, product, onClose, onSubmit }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!open) return;

    if (mode === 'edit' && product) {
      setForm({
        name: product.name,
        category: product.category,
        price: String(product.price),
        stock: String(product.stock),
        image: product.image,
        description: product.description || ''
      });
    } else {
      setForm(EMPTY_FORM);
    }

    setErrors({});
  }, [open, mode, product]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {};
    const price = Number(form.price);
    const stock = Number(form.stock);

    if (!form.name.trim()) nextErrors.name = 'Nama produk wajib diisi.';
    if (!form.category) nextErrors.category = 'Kategori wajib dipilih.';
    if (form.price === '' || Number.isNaN(price) || price <= 0) {
      nextErrors.price = 'Harga harus lebih dari 0.';
    }
    if (form.stock === '' || Number.isNaN(stock) || stock < 0) {
      nextErrors.stock = 'Stok tidak boleh negatif.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSubmit({
      name: form.name.trim(),
      category: form.category,
      price,
      stock,
      image: form.image.trim() || FALLBACK_IMAGE,
      description: form.description.trim()
    });
  };

  const previewStock = form.stock === '' ? 0 : Number(form.stock);
  const stockStatus =
    previewStock <= 0
      ? { label: 'Habis', variant: 'danger' }
      : previewStock <= LOW_STOCK_THRESHOLD
      ? { label: 'Menipis', variant: 'warning' }
      : { label: 'Tersedia', variant: 'success' };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={mode === 'edit' ? 'Edit Produk' : 'Tambah Produk'}
      subtitle="Lengkapi informasi menu yang akan tampil di kasir."
      size="lg"
      footer={
        <>
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Batal
          </button>
          <button type="submit" form="product-form" className="btn btn-gold">
            <Save size={17} />
            {mode === 'edit' ? 'Simpan Perubahan' : 'Tambah Produk'}
          </button>
        </>
      }
    >
      <form id="product-form" className="product-form-layout" onSubmit={handleSubmit}>
        <div className="product-form-fields">
          <div className={`field ${errors.name ? 'has-error' : ''}`}>
            <label htmlFor="product-name">Nama Produk</label>
            <input
              id="product-name"
              type="text"
              value={form.name}
              onChange={(event) => updateField('name', event.target.value)}
              placeholder="Contoh: Kopi Susu Ulu"
              maxLength={60}
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          <div className="form-grid-2">
            <div className={`field ${errors.category ? 'has-error' : ''}`}>
              <label htmlFor="product-category">Kategori</label>
              <select
                id="product-category"
                value={form.category}
                onChange={(event) => updateField('category', event.target.value)}
              >
                {PRODUCT_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              {errors.category && <span className="field-error">{errors.category}</span>}
            </div>

            <div className={`field ${errors.price ? 'has-error' : ''}`}>
              <label htmlFor="product-price">Harga (Rp)</label>
              <input
                id="product-price"
                type="number"
                min="0"
                step="500"
                inputMode="numeric"
                value={form.price}
                onChange={(event) => updateField('price', event.target.value)}
                placeholder="25000"
              />
              {errors.price && <span className="field-error">{errors.price}</span>}
            </div>
          </div>

          <div className="form-grid-2">
            <div className={`field ${errors.stock ? 'has-error' : ''}`}>
              <label htmlFor="product-stock">Stok</label>
              <input
                id="product-stock"
                type="number"
                min="0"
                step="1"
                inputMode="numeric"
                value={form.stock}
                onChange={(event) => updateField('stock', event.target.value)}
                placeholder="50"
              />
              {errors.stock && <span className="field-error">{errors.stock}</span>}
            </div>

            <div className="field">
              <label htmlFor="product-sku">SKU</label>
              <input
                id="product-sku"
                type="text"
                value={mode === 'edit' && product ? product.sku : 'Dibuat otomatis'}
                disabled
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="product-image">URL Gambar</label>
            <input
              id="product-image"
              type="text"
              value={form.image}
              onChange={(event) => updateField('image', event.target.value)}
              placeholder="/assets/img/kopsuulu.jpeg"
            />
            <span className="field-hint">Gunakan path gambar di folder /assets/img/.</span>
          </div>

          <div className="field">
            <label htmlFor="product-description">Deskripsi</label>
            <textarea
              id="product-description"
              rows={3}
              value={form.description}
              onChange={(event) => updateField('description', event.target.value)}
              placeholder="Deskripsi singkat produk"
              maxLength={200}
            />
          </div>
        </div>

        <div className="product-preview">
          <span className="product-preview-label">Pratinjau Kartu Kasir</span>
          <div className="product-preview-card">
            <div className="product-preview-media">
              <img src={resolveAssetUrl(form.image)} alt="" onError={handleImageError} />
            </div>
            <div className="product-preview-body">
              <span className="product-preview-cat">{form.category}</span>
              <strong>{form.name || 'Nama Produk'}</strong>
              <span className="product-preview-price">{formatRupiah(form.price || 0)}</span>
              <span className={`badge badge-${stockStatus.variant}`}>
                Stok {previewStock} &bull; {stockStatus.label}
              </span>
            </div>
          </div>
          {mode === 'edit' && product && (
            <p className="product-preview-sku">SKU: {product.sku}</p>
          )}
          <p className="product-preview-hint">
            Pastikan gambar dan harga sudah benar sebelum menyimpan perubahan.
          </p>
        </div>
      </form>
    </Modal>
  );
}
