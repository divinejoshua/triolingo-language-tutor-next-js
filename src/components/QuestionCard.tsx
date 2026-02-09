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
    const baseClass = 'bg-[#111] border rounded-xl p-4 cursor-pointer transition-all duration-200 font-semibold text-lg text-white';

    if (!isAnswered) {
      if (selectedAnswer === index) {
        return `${baseClass} border-white bg-[rgba(255,255,255,0.1)]`;
      }
      return `${baseClass} border-[#333] hover:border-white`;
    }

    // Answered state
    if (index === question.correct) {
      return `${baseClass} border-white bg-[rgba(255,255,255,0.2)]`;
    }
    if (selectedAnswer === index && index !== question.correct) {
      return `${baseClass} border-[#666] bg-[rgba(100,100,100,0.2)]`;
    }
    return `${baseClass} border-[#333] opacity-50`;
  };

  return (
    <div className="w-full max-w-xl mx-auto text-center">
      <p className="text-[#888] text-sm uppercase tracking-wider mb-2">
        Choose the correct answer
      </p>
      <p className="text-2xl font-bold mb-8 text-white">{question.prompt}</p>

      {question.word && (
        <p className="text-4xl font-extrabold text-white mb-2">
          {question.word}
        </p>
      )}
      {question.pronunciation && (
        <p className="text-[#888] italic mb-8">[{question.pronunciation}]</p>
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
