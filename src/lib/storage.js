import { useEffect, useState } from 'react';

export function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Gagal menyimpan data ke localStorage (${key})`, error);
  }
}

export function usePersistentState(key, initialValue) {
  const [state, setState] = useState(() => {
    const stored = readStorage(key, undefined);
    if (stored !== undefined) return stored;
    return typeof initialValue === 'function' ? initialValue() : initialValue;
  });

  useEffect(() => {
    writeStorage(key, state);
  }, [key, state]);

  return [state, setState];
}
