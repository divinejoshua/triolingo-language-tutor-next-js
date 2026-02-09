'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState, useCallback, useEffect } from 'react';
import Link from 'next/link';
import ProgressBar from '@/components/ProgressBar';
import QuestionCard from '@/components/QuestionCard';
import Toast from '@/components/Toast';
import { languageData } from '@/data/languages';
import { useProgress } from '@/hooks/useProgress';

type GameState = 'playing' | 'answered' | 'results';

export default function LessonPage() {
  const params = useParams();
  const router = useRouter();
  const languageKey = params.language as string;
  const lessonId = parseInt(params.lessonId as string);

  const language = languageData[languageKey];
  const lesson = language?.lessons.find(l => l.id === lessonId);

  const { progress, loseHeart, completeLesson, restoreHearts } = useProgress();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [hearts, setHearts] = useState(progress.hearts);
  const [gameState, setGameState] = useState<GameState>('playing');
  const [showToast, setShowToast] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [lessonCompleted, setLessonCompleted] = useState(false);

  // Sync hearts with progress
  useEffect(() => {
    setHearts(progress.hearts);
  }, [progress.hearts]);

  const currentQuestion = lesson?.questions[currentQuestionIndex];
  const totalQuestions = lesson?.questions.length ?? 0;

  const handleSelectAnswer = useCallback((index: number) => {
    if (gameState !== 'playing') return;
    setSelectedAnswer(index);
  }, [gameState]);

  const handleCheck = useCallback(() => {
    if (selectedAnswer === null || !currentQuestion) return;

    const correct = selectedAnswer === currentQuestion.correct;
    setIsCorrect(correct);
    setShowToast(true);
    setGameState('answered');

    if (correct) {
      setCorrectAnswers(prev => prev + 1);
    } else {
      loseHeart();
      setHearts(prev => prev - 1);
    }
  }, [selectedAnswer, currentQuestion, loseHeart]);

  const handleContinue = useCallback(() => {
    setShowToast(false);

    // Check if out of hearts
    if (hearts <= 0) {
      setLessonCompleted(false);
      setGameState('results');
      return;
    }

    // Check if lesson is complete
    if (currentQuestionIndex >= totalQuestions - 1) {
      const accuracy = Math.round((correctAnswers + (isCorrect ? 0 : 0)) / totalQuestions * 100);
      const xpEarned = Math.round(10 + (accuracy / 10));
      completeLesson(languageKey, lessonId, xpEarned);
      setLessonCompleted(true);
      setGameState('results');
      return;
    }

    // Next question
    setCurrentQuestionIndex(prev => prev + 1);
    setSelectedAnswer(null);
    setGameState('playing');
  }, [hearts, currentQuestionIndex, totalQuestions, correctAnswers, isCorrect, completeLesson, languageKey, lessonId]);

  const handleCloseToast = useCallback(() => {
    setShowToast(false);
  }, []);

  if (!language || !lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Lesson not found</h1>
          <Link href="/" className="text-[#1cb0f6] hover:underline">
            Go back home
          </Link>
        </div>
      </div>
    );
  }

  // Results screen
  if (gameState === 'results') {
    const accuracy = Math.round((correctAnswers / totalQuestions) * 100);
    const xpEarned = lessonCompleted ? Math.round(10 + (accuracy / 10)) : 0;

    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-7xl mb-4">
            {lessonCompleted ? '🎉' : '💔'}
          </div>
          <h2 className="text-3xl font-extrabold mb-8">
            {lessonCompleted ? 'Lesson Complete!' : 'Out of Hearts!'}
          </h2>

          <div className="flex justify-center gap-12 mb-8">
            <div className="text-center">
              <p className="text-3xl font-extrabold text-[#58cc02]">+{xpEarned}</p>
              <p className="text-[#777] text-sm">XP</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-extrabold text-[#58cc02]">{accuracy}%</p>
              <p className="text-[#777] text-sm">Accuracy</p>
            </div>
          </div>

          <button
            onClick={() => {
              if (!lessonCompleted) {
                restoreHearts();
              }
              router.push(`/learn/${languageKey}`);
            }}
            className="bg-[#58cc02] hover:bg-[#46a302] text-white font-bold py-4 px-8 rounded-xl text-lg uppercase tracking-wider shadow-[0_4px_0_#46a302] active:shadow-[0_2px_0_#46a302] active:translate-y-[2px] transition-all"
          >
            Continue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center gap-4 p-4 md:p-6">
        <button
          onClick={() => {
            if (confirm('Are you sure you want to quit? Your progress will be lost.')) {
              router.push(`/learn/${languageKey}`);
            }
          }}
          className="text-[#777] hover:text-white text-2xl transition-colors"
        >
          ✕
        </button>

        <ProgressBar current={currentQuestionIndex} total={totalQuestions} />

        <div className="flex items-center gap-1 font-bold">
          <span className="text-xl">❤️</span>
          <span>{hearts}</span>
        </div>
      </header>

      {/* Question Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 pb-32">
        {currentQuestion && (
          <QuestionCard
            question={currentQuestion}
            selectedAnswer={selectedAnswer}
            isAnswered={gameState === 'answered'}
            onSelectAnswer={handleSelectAnswer}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 md:p-6 bg-[#131f24]">
        <div className="max-w-xl mx-auto">
          {gameState === 'playing' ? (
            <button
              onClick={handleCheck}
              disabled={selectedAnswer === null}
              className={`
                w-full py-4 rounded-xl text-lg font-bold uppercase tracking-wider transition-all
                ${selectedAnswer !== null
                  ? 'bg-[#58cc02] hover:bg-[#46a302] text-white shadow-[0_4px_0_#46a302] active:shadow-[0_2px_0_#46a302] active:translate-y-[2px]'
                  : 'bg-[#3c3c3c] text-[#777] cursor-not-allowed shadow-[0_4px_0_#2a2a2a]'
                }
              `}
            >
              Check
            </button>
          ) : (
            <button
              onClick={handleContinue}
              className="w-full py-4 rounded-xl text-lg font-bold uppercase tracking-wider bg-[#58cc02] hover:bg-[#46a302] text-white shadow-[0_4px_0_#46a302] active:shadow-[0_2px_0_#46a302] active:translate-y-[2px] transition-all"
            >
              Continue
            </button>
          )}
        </div>
      </footer>

      {/* Toast */}
      {showToast && (
        <Toast
          message={isCorrect ? 'Correct!' : 'Incorrect!'}
          type={isCorrect ? 'correct' : 'incorrect'}
          onClose={handleCloseToast}
          duration={2000}
        />
      )}
    </div>
  );
}
