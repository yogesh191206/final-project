import { useCallback, useEffect, useRef, useState } from 'react';

// Browser SpeechSynthesis helper for Tamil lesson audio (fallback narration)
export function useSpeech() {
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    setSupported(true);
    const pick = () => {
      const voices = window.speechSynthesis.getVoices();
      voiceRef.current =
        voices.find((v) => v.lang?.toLowerCase().startsWith('ta')) ??
        voices.find((v) => v.lang?.toLowerCase().startsWith('hi')) ??
        null;
    };
    pick();
    window.speechSynthesis.addEventListener('voiceschanged', pick);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', pick);
      window.speechSynthesis.cancel();
    };
  }, []);

  const speak = useCallback((text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    // Split long text into sentence chunks — some engines truncate long utterances
    const chunks = text
      .replace(/\s+/g, ' ')
      .match(/[^.!?।\n]+[.!?।]?/g)
      ?.reduce<string[]>((acc, s) => {
        const last = acc[acc.length - 1];
        if (last && (last + s).length < 220) acc[acc.length - 1] = last + s;
        else acc.push(s);
        return acc;
      }, []) ?? [text];

    let done = 0;
    setProgress(0);
    chunks.forEach((chunk, i) => {
      const u = new SpeechSynthesisUtterance(chunk.trim());
      u.lang = 'ta-IN';
      u.rate = 0.95;
      if (voiceRef.current) u.voice = voiceRef.current;
      u.onend = () => {
        done += 1;
        setProgress(Math.round((done / chunks.length) * 100));
        if (i === chunks.length - 1) {
          setSpeaking(false);
          setPaused(false);
        }
      };
      window.speechSynthesis.speak(u);
    });
    setSpeaking(true);
    setPaused(false);
  }, []);

  const pause = useCallback(() => {
    window.speechSynthesis.pause();
    setPaused(true);
  }, []);

  const resume = useCallback(() => {
    window.speechSynthesis.resume();
    setPaused(false);
  }, []);

  const stop = useCallback(() => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
    setPaused(false);
    setProgress(0);
  }, []);

  return { supported, speaking, paused, progress, speak, pause, resume, stop };
}
