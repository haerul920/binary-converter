'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface QuizQuestion {
  id: string;
  text: string;
  choices: { id: string; text: string }[];
  correctChoiceId?: string;
  timeLimitSec: number;
}

interface QuizPlayerProps {
  questions: QuizQuestion[];
  onComplete: (score: number, answers: Record<string, string>) => void;
}

export default function QuizPlayer({ questions, onComplete }: QuizPlayerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(questions[0]?.timeLimitSec || 30);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = questions[currentIndex];

  // Timer
  useEffect(() => {
    if (timeLeft <= 0) {
      handleNext();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // Reset timer when question changes
  useEffect(() => {
    setTimeLeft(currentQuestion?.timeLimitSec || 30);
    setSelectedAnswer(null);
  }, [currentIndex, currentQuestion]);

  const handleNext = () => {
    if (selectedAnswer) {
      setAnswers((prev) => ({
        ...prev,
        [currentQuestion.id]: selectedAnswer,
      }));
    }

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Quiz complete
      const finalAnswers = {
        ...answers,
        ...(selectedAnswer ? { [currentQuestion.id]: selectedAnswer } : {}),
      };
      
      // Calculate score
      let correct = 0;
      questions.forEach((q) => {
        if (finalAnswers[q.id] === q.correctChoiceId) {
          correct++;
        }
      });
      
      const score = Math.round((correct / questions.length) * 100);
      setShowResult(true);
      setTimeout(() => {
        onComplete(score, finalAnswers);
      }, 2000);
    }
  };

  if (!currentQuestion) {
    return (
      <div className="text-center">
        <p className="text-gray-600 dark:text-gray-400">
          Tidak ada pertanyaan tersedia
        </p>
      </div>
    );
  }

  if (showResult) {
    const correct = Object.keys(answers).filter(
      (qId) => answers[qId] === questions.find((q) => q.id === qId)?.correctChoiceId
    ).length;
    const score = Math.round((correct / questions.length) * 100);

    return (
      <div className="text-center">
        <div className="mb-6 inline-flex h-24 w-24 items-center justify-center rounded-full bg-gradient-blue">
          <span className="text-4xl font-bold text-white">{score}</span>
        </div>
        <h3 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">
          Quiz Selesai!
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Kamu menjawab {correct} dari {questions.length} pertanyaan dengan benar
        </p>
      </div>
    );
  }

  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="mx-auto max-w-3xl">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">
            Pertanyaan {currentIndex + 1} dari {questions.length}
          </span>
          <span className="font-medium text-primary-600 dark:text-primary-400">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800">
          <div
            className="h-full rounded-full bg-gradient-blue transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Timer */}
      <div className="mb-6 flex items-center justify-center">
        <div
          className={cn(
            'flex h-16 w-16 items-center justify-center rounded-full border-4 text-2xl font-bold',
            timeLeft <= 10
              ? 'border-red-500 text-red-500'
              : 'border-primary-500 text-primary-600 dark:text-primary-400'
          )}
        >
          {timeLeft}
        </div>
      </div>

      {/* Question */}
      <div className="mb-8 rounded-xl border border-gray-200 bg-white p-8 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
          {currentQuestion.text}
        </h3>
      </div>

      {/* Choices */}
      <div className="mb-8 space-y-3">
        {currentQuestion.choices.map((choice) => (
          <button
            key={choice.id}
            onClick={() => setSelectedAnswer(choice.id)}
            className={cn(
              'w-full rounded-xl border-2 p-4 text-left transition-all',
              selectedAnswer === choice.id
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                : 'border-gray-200 bg-white hover:border-gray-300 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-gray-700'
            )}
          >
            <div className="flex items-center">
              <div
                className={cn(
                  'mr-4 flex h-6 w-6 items-center justify-center rounded-full border-2',
                  selectedAnswer === choice.id
                    ? 'border-primary-500 bg-primary-500'
                    : 'border-gray-300 dark:border-gray-700'
                )}
              >
                {selectedAnswer === choice.id && (
                  <svg
                    className="h-4 w-4 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </div>
              <span className="text-gray-900 dark:text-white">{choice.text}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Next Button */}
      <button
        onClick={handleNext}
        disabled={!selectedAnswer}
        className={cn(
          'w-full rounded-xl py-4 text-center font-semibold text-white transition-all',
          selectedAnswer
            ? 'bg-gradient-blue shadow-md hover:shadow-lg'
            : 'cursor-not-allowed bg-gray-300 dark:bg-gray-700'
        )}
      >
        {currentIndex < questions.length - 1 ? 'Lanjut' : 'Selesai'}
      </button>
    </div>
  );
}
