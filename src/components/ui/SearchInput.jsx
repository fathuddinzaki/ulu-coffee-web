import React from 'react';
import { Search, X } from 'lucide-react';

export function SearchInput({ value, onChange, placeholder = 'Cari...', className = '' }) {
  return (
    <label className={`search-box ${className}`.trim()}>
      <Search size={17} className="search-box-icon" />
      <input
        type="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      {value && (
        <button
          type="button"
          className="search-box-clear"
          onClick={() => onChange({ target: { value: '' } })}
          aria-label="Hapus pencarian"
        >
          <X size={14} />
        </button>
      )}
    </label>
  );
}
