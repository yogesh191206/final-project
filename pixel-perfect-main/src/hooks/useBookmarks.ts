import { useCallback, useEffect, useState } from 'react';
import { getItem, setItem, STORAGE_KEYS } from '@/lib/storage';

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setBookmarks(getItem<string[]>(STORAGE_KEYS.bookmarks, []));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    setItem(STORAGE_KEYS.bookmarks, bookmarks);
  }, [bookmarks, hydrated]);

  const isBookmarked = useCallback(
    (id: string) => bookmarks.includes(id),
    [bookmarks]
  );

  const toggleBookmark = useCallback((id: string) => {
    setBookmarks((b) =>
      b.includes(id) ? b.filter((x) => x !== id) : [...b, id]
    );
  }, []);

  return { bookmarks, isBookmarked, toggleBookmark };
}
