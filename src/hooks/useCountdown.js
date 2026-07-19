import { useState, useEffect } from 'react';

export function useCountdown(initialMinutes, storageKey) {
  const getInitial = () => {
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      const endTime = parseInt(stored, 10);
      const remaining = Math.max(0, Math.floor((endTime - Date.now()) / 1000));
      return remaining > 0 ? remaining : initialMinutes * 60;
    }
    const endTime = Date.now() + initialMinutes * 60 * 1000;
    localStorage.setItem(storageKey, endTime.toString());
    return initialMinutes * 60;
  };

  const [seconds, setSeconds] = useState(getInitial);

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          clearInterval(timer);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [seconds]);

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  return { mm, ss, seconds };
}
