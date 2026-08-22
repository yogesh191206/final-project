import { useCallback, useEffect, useRef, useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { synthesizeLesson, TAMIL_VOICE } from '@/lib/tts.functions';
import { useSpeech } from '@/hooks/useSpeech';

type Status = 'idle' | 'loading' | 'playing' | 'paused';

// Module-level cache so already-synthesised chunks are reused across
// remounts and repeated Play presses (no duplicate API requests).
const audioCache = new Map<string, string>();
const inflight = new Map<string, Promise<{ audio: string; total: number }>>();
const cacheKey = (text: string, index: number) => `${index}::${text.length}::${text.slice(0, 60)}`;

/**
 * Lesson narration: prefers the server-side Tamil neural voice
 * (natural Tamil male teacher) and falls back to the browser voice when the
 * server voice is unavailable.
 */
export function useLessonAudio(text: string) {
  const synthesize = useServerFn(synthesizeLesson);
  const fallback = useSpeech();

  const [status, setStatus] = useState<Status>('idle');
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [usingFallback, setUsingFallback] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const chunksRef = useRef<string[]>([]);
  const indexRef = useRef(0);
  const cancelledRef = useRef(false);

  // Reset when the lesson text changes
  useEffect(() => {
    return () => {
      cancelledRef.current = true;
      audioRef.current?.pause();
      audioRef.current = null;
      chunksRef.current = [];
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [text]);

  const totalRef = useRef(0);

  const fetchChunk = useCallback(
    async (i: number): Promise<{ audio: string; total: number }> => {
      const key = cacheKey(text, i);
      const cached = audioCache.get(key);
      if (cached) return { audio: cached, total: totalRef.current };
      let pending = inflight.get(key);
      if (!pending) {
        pending = synthesize({ data: { text, index: i } }).then((res) => {
          if (!res.available || !res.audio) throw new Error('unavailable');
          audioCache.set(key, res.audio);
          return { audio: res.audio, total: res.total };
        });
        inflight.set(key, pending);
        void pending.catch(() => undefined).finally(() => inflight.delete(key));
      }
      return pending;
    },
    [synthesize, text],
  );

  const playChunk = useCallback(
    async (i: number) => {
      if (cancelledRef.current) return;
      const total = totalRef.current;
      if (total > 0 && i >= total) {
        setStatus('idle');
        setProgress(100);
        indexRef.current = 0;
        return;
      }
      indexRef.current = i;
      if (total > 0) setProgress(Math.round((i / total) * 100));

      // Fetch this chunk if we do not already have it, then start the next
      // fetch while the current chunk plays.
      if (!chunksRef.current[i]) {
        setStatus('loading');
        const got = await fetchChunk(i);
        if (cancelledRef.current) return;
        totalRef.current = got.total;
        chunksRef.current[i] = got.audio;
      }

      const audio = new Audio(`data:audio/wav;base64,${chunksRef.current[i]}`);
      audioRef.current = audio;
      audio.onended = () => void playChunk(i + 1).catch(() => undefined);
      audio.onerror = () => {
        setError('ஒலி இயக்கத்தில் சிக்கல் ஏற்பட்டது.');
        setStatus('idle');
      };
      void audio.play().catch(() => {
        setError('ஒலியை இயக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.');
        setStatus('idle');
      });
      setStatus('playing');

      // Prefetch the next chunk in the background for smooth playback.
      for (const next of [i + 1, i + 2]) {
        if (next < totalRef.current && !chunksRef.current[next]) {
          void fetchChunk(next)
            .then((r) => {
              chunksRef.current[next] = r.audio;
            })
            .catch(() => undefined);
        }
      }
    },
    [fetchChunk, text],
  );

  const play = useCallback(async () => {
    setError(null);
    cancelledRef.current = false;
    try {
      await playChunk(indexRef.current);
      setUsingFallback(false);
      return;
    } catch {
      // fall through to the browser voice
    }
    if (cancelledRef.current) return;
    setUsingFallback(true);
    fallback.speak(text);
    setStatus('playing');
  }, [fallback, playChunk, text]);


  const pause = useCallback(() => {
    if (usingFallback) fallback.pause();
    else audioRef.current?.pause();
    setStatus('paused');
  }, [fallback, usingFallback]);

  const resume = useCallback(() => {
    if (usingFallback) fallback.resume();
    else void audioRef.current?.play().catch(() => undefined);
    setStatus('playing');
  }, [fallback, usingFallback]);

  const stop = useCallback(() => {
    cancelledRef.current = true;
    audioRef.current?.pause();
    audioRef.current = null;
    indexRef.current = 0;
    fallback.stop();
    setStatus('idle');
    setProgress(0);
  }, [fallback]);

  // Keep fallback playback state in sync
  useEffect(() => {
    if (!usingFallback) return;
    if (status === 'playing' && !fallback.speaking) setStatus('idle');
    setProgress(fallback.progress);
  }, [usingFallback, fallback.speaking, fallback.progress, status]);

  return {
    supported: true,
    voice: TAMIL_VOICE,
    usingFallback,
    status,
    progress,
    error,
    play,
    pause,
    resume,
    stop,
  };
}
