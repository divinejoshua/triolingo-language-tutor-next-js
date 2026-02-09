'use client';

import { useState, useEffect, useCallback } from 'react';
import { UserProgress } from '@/types';

const DEFAULT_PROGRESS: UserProgress = {
  xp: 0,
  streak: 0,
  hearts: 5,
  completedLessons: {},
  lastPlayed: null,
};

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(DEFAULT_PROGRESS);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load progress from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('triolingoProgress');
    if (saved) {
      try {
        const data = JSON.parse(saved) as UserProgress;
        // Check streak
        const today = new Date().toDateString();
        const yesterday = new Date(Date.now() - 86400000).toDateString();

        if (data.lastPlayed !== today && data.lastPlayed !== yesterday && data.lastPlayed) {
          // Streak broken
          data.streak = 0;
        }

        setProgress(data);
      } catch {
        setProgress(DEFAULT_PROGRESS);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save progress to localStorage
  const saveProgress = useCallback((newProgress: UserProgress) => {
    localStorage.setItem('triolingoProgress', JSON.stringify(newProgress));
    setProgress(newProgress);
  }, []);

  const addXP = useCallback((amount: number) => {
    setProgress(prev => {
      const newProgress = { ...prev, xp: prev.xp + amount };
      localStorage.setItem('triolingoProgress', JSON.stringify(newProgress));
      return newProgress;
    });
  }, []);

  const loseHeart = useCallback(() => {
    setProgress(prev => {
      const newProgress = { ...prev, hearts: Math.max(0, prev.hearts - 1) };
      localStorage.setItem('triolingoProgress', JSON.stringify(newProgress));
      return newProgress;
    });
  }, []);

  const restoreHearts = useCallback(() => {
    setProgress(prev => {
      const newProgress = { ...prev, hearts: 5 };
      localStorage.setItem('triolingoProgress', JSON.stringify(newProgress));
      return newProgress;
    });
  }, []);

  const completeLesson = useCallback((languageKey: string, lessonId: number, xpEarned: number) => {
    setProgress(prev => {
      const completedLessons = { ...prev.completedLessons };
      if (!completedLessons[languageKey]) {
        completedLessons[languageKey] = [];
      }
      if (!completedLessons[languageKey].includes(lessonId)) {
        completedLessons[languageKey].push(lessonId);
      }

      const today = new Date().toDateString();
      const newStreak = prev.lastPlayed !== today ? prev.streak + 1 : prev.streak;

      const newProgress: UserProgress = {
        ...prev,
        xp: prev.xp + xpEarned,
        streak: newStreak,
        completedLessons,
        lastPlayed: today,
      };

      localStorage.setItem('triolingoProgress', JSON.stringify(newProgress));
      return newProgress;
    });
  }, []);

  const isLessonCompleted = useCallback((languageKey: string, lessonId: number) => {
    return progress.completedLessons[languageKey]?.includes(lessonId) ?? false;
  }, [progress.completedLessons]);

  const getCompletedLessons = useCallback((languageKey: string) => {
    return progress.completedLessons[languageKey] ?? [];
  }, [progress.completedLessons]);

  return {
    progress,
    isLoaded,
    saveProgress,
    addXP,
    loseHeart,
    restoreHearts,
    completeLesson,
    isLessonCompleted,
    getCompletedLessons,
  };
}
