'use client';

import Link from 'next/link';
import { Lesson, LessonStatus } from '@/types';

interface LessonNodeProps {
  lesson: Lesson;
  status: LessonStatus;
  languageKey: string;
  showConnector?: boolean;
  connectorCompleted?: boolean;
}

export default function LessonNode({
  lesson,
  status,
  languageKey,
  showConnector = false,
  connectorCompleted = false
}: LessonNodeProps) {
  const isClickable = status !== 'locked';

  const nodeContent = (
    <div className="flex flex-col items-center">
      <div
        className={`
          w-[70px] h-[70px] rounded-full flex items-center justify-center text-3xl
          mb-2 transition-all duration-300 border-4
          ${status === 'completed'
            ? 'bg-[#58cc02] border-[#46a302]'
            : status === 'current'
            ? 'bg-[#223843] border-[#58cc02] shadow-[0_0_20px_rgba(88,204,2,0.4)] animate-pulse'
            : 'bg-[#223843] border-[#777] opacity-50'
          }
        `}
      >
        {status === 'completed' ? '✓' : lesson.icon}
      </div>
      <span className={`font-semibold text-sm ${status === 'locked' ? 'text-[#777]' : 'text-white'}`}>
        {lesson.title}
      </span>
    </div>
  );

  return (
    <div className="flex flex-col items-center">
      {showConnector && (
        <div className={`w-1 h-8 ${connectorCompleted ? 'bg-[#58cc02]' : 'bg-[#223843]'}`} />
      )}
      {isClickable ? (
        <Link
          href={`/learn/${languageKey}/lesson/${lesson.id}`}
          className="hover:scale-105 transition-transform"
        >
          {nodeContent}
        </Link>
      ) : (
        <div className="cursor-not-allowed">
          {nodeContent}
        </div>
      )}
    </div>
  );
}
