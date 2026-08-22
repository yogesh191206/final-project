import { useCallback, useEffect, useState } from 'react';
import { getItem, setItem, STORAGE_KEYS } from '@/lib/storage';

export function useStreak() {
  const [streak, setStreak] = useState<number>(0);
  const [lastVisit, setLastVisit] = useState<string>('');
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setStreak(getItem<number>(STORAGE_KEYS.streak, 0));
    setLastVisit(getItem<string>(STORAGE_KEYS.lastVisit, ''));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const today = new Date().toISOString().slice(0, 10);
    if (lastVisit === today) return;
    const yesterday = new Date(Date.now() - 86400000)
      .toISOString()
      .slice(0, 10);
    let newStreak = streak;
    if (lastVisit === yesterday) newStreak = streak + 1;
    else if (lastVisit !== '') newStreak = 1;
    else newStreak = 1;
    setStreak(newStreak);
    setLastVisit(today);
    setItem(STORAGE_KEYS.streak, newStreak);
    setItem(STORAGE_KEYS.lastVisit, today);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);


  const incrementStreak = useCallback(() => {
    setStreak((s) => {
      const n = s + 1;
      setItem(STORAGE_KEYS.streak, n);
      return n;
    });
  }, []);

  return { streak, incrementStreak };
}
