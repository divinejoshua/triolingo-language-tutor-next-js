'use client';

import { Question } from '@/types';

interface QuestionCardProps {
  question: Question;
  selectedAnswer: number | null;
  isAnswered: boolean;
  onSelectAnswer: (index: number) => void;
}

export default function QuestionCard({
  question,
  selectedAnswer,
  isAnswered,
  onSelectAnswer
}: QuestionCardProps) {
  const getOptionClass = (index: number) => {
    const baseClass = 'bg-[#223843] border-2 rounded-xl p-4 cursor-pointer transition-all duration-200 font-semibold text-lg text-white';

    if (!isAnswered) {
      if (selectedAnswer === index) {
        return `${baseClass} border-[#1cb0f6] bg-[rgba(28,176,246,0.1)]`;
      }
      return `${baseClass} border-[#223843] hover:border-[#1cb0f6]`;
    }

    // Answered state
    if (index === question.correct) {
      return `${baseClass} border-[#58cc02] bg-[rgba(88,204,2,0.2)]`;
    }
    if (selectedAnswer === index && index !== question.correct) {
      return `${baseClass} border-[#ff4b4b] bg-[rgba(255,75,75,0.2)]`;
    }
    return `${baseClass} border-[#223843] opacity-50`;
  };

  return (
    <div className="w-full max-w-xl mx-auto text-center">
      <p className="text-[#777] text-sm uppercase tracking-wider mb-2">
        Choose the correct answer
      </p>
      <p className="text-2xl font-bold mb-8">{question.prompt}</p>

      {question.word && (
        <p className="text-4xl font-extrabold text-[#58cc02] mb-2">
          {question.word}
        </p>
      )}
      {question.pronunciation && (
        <p className="text-[#777] italic mb-8">[{question.pronunciation}]</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {question.options.map((option, index) => (
          <button
            key={index}
            className={getOptionClass(index)}
            onClick={() => !isAnswered && onSelectAnswer(index)}
            disabled={isAnswered}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
