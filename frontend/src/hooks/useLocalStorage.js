import { useState, useEffect } from 'react';
import { safeStorage } from '../utils/localStorage';

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    return safeStorage.getItem(key, initialValue);
  });

  useEffect(() => {
    safeStorage.setItem(key, storedValue);
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
