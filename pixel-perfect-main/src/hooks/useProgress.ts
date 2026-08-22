import { useCallback, useEffect, useState } from 'react';
import { getItem, setItem, STORAGE_KEYS } from '@/lib/storage';

export interface ProgressState {
  completedLessons: string[];
  quizScores: Record<string, number>;
  lessonQuizScores: Record<string, number>;
}

const initial: ProgressState = { completedLessons: [], quizScores: {}, lessonQuizScores: {} };

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(initial);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = getItem<ProgressState>(STORAGE_KEYS.progress, initial);
    setProgress({ ...initial, ...stored });
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    setItem(STORAGE_KEYS.progress, progress);
  }, [progress, hydrated]);

  const isLessonCompleted = useCallback(
    (lessonId: string) => progress.completedLessons.includes(lessonId),
    [progress.completedLessons]
  );

  const markLessonCompleted = useCallback((lessonId: string) => {
    setProgress((p) =>
      p.completedLessons.includes(lessonId)
        ? p
        : { ...p, completedLessons: [...p.completedLessons, lessonId] }
    );
  }, []);

  const unmarkLessonCompleted = useCallback((lessonId: string) => {
    setProgress((p) => ({
      ...p,
      completedLessons: p.completedLessons.filter((id) => id !== lessonId),
    }));
  }, []);

  const saveQuizScore = useCallback((courseId: string, score: number) => {
    setProgress((p) => ({
      ...p,
      quizScores: { ...p.quizScores, [courseId]: score },
    }));
  }, []);

  const saveLessonQuizScore = useCallback((lessonId: string, score: number) => {
    setProgress((p) => ({
      ...p,
      lessonQuizScores: { ...p.lessonQuizScores, [lessonId]: score },
    }));
  }, []);

  const getLessonQuizScore = useCallback(
    (lessonId: string) => progress.lessonQuizScores[lessonId],
    [progress.lessonQuizScores]
  );

  const isQuizPassed = useCallback(
    (lessonId: string) => (progress.lessonQuizScores[lessonId] ?? 0) >= 60,
    [progress.lessonQuizScores]
  );

  const getCourseProgress = useCallback(
    (courseId: string, totalLessons: number) => {
      const done = progress.completedLessons.filter((id) =>
        id.startsWith(`${courseId}-l`)
      ).length;
      return totalLessons > 0 ? Math.round((done / totalLessons) * 100) : 0;
    },
    [progress.completedLessons]
  );

  const resetProgress = useCallback(() => setProgress(initial), []);

  return {
    progress,
    isLessonCompleted,
    markLessonCompleted,
    unmarkLessonCompleted,
    saveQuizScore,
    saveLessonQuizScore,
    getLessonQuizScore,
    isQuizPassed,
    getCourseProgress,
    resetProgress,
  };
}
