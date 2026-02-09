'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import LessonNode from '@/components/LessonNode';
import { languageData } from '@/data/languages';
import { useProgress } from '@/hooks/useProgress';
import { LessonStatus } from '@/types';

export default function LanguagePage() {
  const params = useParams();
  const router = useRouter();
  const languageKey = params.language as string;
  const language = languageData[languageKey];

  const { progress, isLoaded, getCompletedLessons } = useProgress();
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);

  useEffect(() => {
    if (isLoaded) {
      setCompletedLessons(getCompletedLessons(languageKey));
    }
  }, [isLoaded, languageKey, getCompletedLessons]);

  if (!language) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Language not found</h1>
          <Link href="/" className="text-[#888] hover:text-white hover:underline">
            Go back home
          </Link>
        </div>
      </div>
    );
  }

  const getLessonStatus = (lessonId: number, index: number): LessonStatus => {
    if (completedLessons.includes(lessonId)) {
      return 'completed';
    }
    // First lesson or previous lesson is completed
    if (index === 0 || completedLessons.includes(language.lessons[index - 1].id)) {
      return 'current';
    }
    return 'locked';
  };

  const progressPercentage = language.lessons.length > 0
    ? Math.round((completedLessons.length / language.lessons.length) * 100)
    : 0;

  return (
    <div className="min-h-screen">
      <Navbar
        showStats
        streak={progress.streak}
        xp={progress.xp}
        hearts={progress.hearts}
      />

      <main className="max-w-2xl mx-auto px-4 py-8">
        <button
          onClick={() => router.push('/')}
          className="text-[#888] font-semibold mb-6 hover:text-white transition-colors"
        >
          ← Back
        </button>

        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-extrabold text-white">{language.name}</h2>

          {/* Progress Ring */}
          <div className="relative w-[70px] h-[70px]">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#333"
                strokeWidth="8"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#fff"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 45}`}
                strokeDashoffset={`${2 * Math.PI * 45 * (1 - progressPercentage / 100)}`}
                className="transition-all duration-500"
              />
            </svg>
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-bold text-sm text-white">
              {progressPercentage}%
            </span>
          </div>
        </div>

        {/* Lesson Path */}
        <div className="flex flex-col items-center gap-0">
          {language.lessons.map((lesson, index) => {
            const status = getLessonStatus(lesson.id, index);
            const prevCompleted = index > 0 && completedLessons.includes(language.lessons[index - 1].id);

            return (
              <LessonNode
                key={lesson.id}
                lesson={lesson}
                status={status}
                languageKey={languageKey}
                showConnector={index > 0}
                connectorCompleted={prevCompleted}
              />
            );
          })}
        </div>
      </main>
    </div>
  );
}
