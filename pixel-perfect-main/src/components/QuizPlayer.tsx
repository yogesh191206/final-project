import { useState } from 'react';
import type { Quiz, QuizQuestion } from '@/types';
import { CheckCircle2, XCircle, RotateCcw, Trophy, ChevronLeft, ChevronRight } from 'lucide-react';
import { ProgressBar } from './ProgressBar';

interface QuizPlayerProps {
  quiz: Quiz;
  onComplete: (score: number) => void;
}

export function QuizPlayer({ quiz, onComplete }: QuizPlayerProps) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);
  const [selected, setSelected] = useState<string>('');
  const [showExplanation, setShowExplanation] = useState(false);

  const question = quiz.questions[current] as QuizQuestion;
  const total = quiz.questions.length;
  const isAnswered = answers[question.id] !== undefined;

  const handleAnswer = (answer: string) => {
    if (isAnswered) return;
    setSelected(answer);
    setAnswers((a) => ({ ...a, [question.id]: answer }));
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (current < total - 1) {
      setCurrent((c) => c + 1);
      setSelected('');
      setShowExplanation(false);
    } else {
      finishQuiz();
    }
  };

  const handlePrev = () => {
    if (current > 0) {
      setCurrent((c) => c - 1);
      const prevAnswer = answers[quiz.questions[current - 1]!.id] ?? '';
      setSelected(prevAnswer);
      setShowExplanation(!!prevAnswer);
    }
  };

  const finishQuiz = () => {
    let score = 0;
    for (const q of quiz.questions) {
      if (answers[q.id]?.toLowerCase().trim() === q.correctAnswer.toLowerCase().trim()) {
        score++;
      }
    }
    const pct = Math.round((score / total) * 100);
    onComplete(pct);
    setShowResult(true);
  };

  const retry = () => {
    setCurrent(0);
    setAnswers({});
    setSelected('');
    setShowExplanation(false);
    setShowResult(false);
  };

  if (showResult) {
    let score = 0;
    for (const q of quiz.questions) {
      if (answers[q.id]?.toLowerCase().trim() === q.correctAnswer.toLowerCase().trim()) score++;
    }
    const pct = Math.round((score / total) * 100);
    return (
      <div className="card p-8 text-center animate-pop">
        <div className={`w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center ${pct >= 60 ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'}`}>
          <Trophy className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold mb-2">வினாடி வினா முடிந்தது!</h2>
        <p className="text-3xl font-bold text-brand-600 dark:text-brand-400 mb-2">{pct}%</p>
        <p className="text-ink-500 dark:text-ink-400 mb-6">
          {total} கேள்விகளில் {score} சரியாக பதிலளித்தீர்கள்
        </p>
        <button onClick={retry} className="btn-primary">
          <RotateCcw className="w-5 h-5" />
          மீண்டும் முயற்சிக்க
        </button>
      </div>
    );
  }

  const isCorrect = isAnswered && selected.toLowerCase().trim() === question.correctAnswer.toLowerCase().trim();

  return (
    <div className="card p-6 sm:p-8 animate-fade-in">
      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-sm mb-2">
          <span className="font-medium text-ink-600 dark:text-ink-300">கேள்வி {current + 1} / {total}</span>
          <span className="text-ink-400">{Math.round(((current) / total) * 100)}% முடிந்தது</span>
        </div>
        <ProgressBar value={Math.round((current / total) * 100)} />
      </div>

      {/* Question */}
      <div className="mb-6">
        <span className="badge bg-ink-100 dark:bg-ink-800 text-ink-500 dark:text-ink-400 mb-3">
          {question.type === 'mcq' ? 'பல தேர்வு' : question.type === 'truefalse' ? 'சரி/தவறு' : 'பொருத்து'}
        </span>
        <h3 className="text-lg font-semibold leading-relaxed">{question.question}</h3>
      </div>

      {/* Answer area */}
      {question.type === 'fillblank' ? (
        <div>
          <input
            type="text"
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            disabled={isAnswered}
            onKeyDown={(e) => { if (e.key === 'Enter' && selected && !isAnswered) handleAnswer(selected); }}
            placeholder="பதில் இங்கே எழுதுங்கள்..."
            className="input mb-3"
          />
          {!isAnswered && (
            <button onClick={() => selected && handleAnswer(selected)} disabled={!selected} className="btn-primary">
              பதில் சமர்ப்பிக்க
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-3">
          {question.options?.map((opt, i) => {
            const isThisCorrect = isAnswered && opt === question.correctAnswer;
            const isThisWrong = isAnswered && opt === selected && opt !== question.correctAnswer;
            return (
              <button
                key={i}
                onClick={() => handleAnswer(opt)}
                disabled={isAnswered}
                className={`flex items-center justify-between p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                  isThisCorrect
                    ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                    : isThisWrong
                    ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                    : isAnswered
                    ? 'border-ink-200 dark:border-ink-800 opacity-60'
                    : 'border-ink-200 dark:border-ink-700 hover:border-brand-400 dark:hover:border-brand-500 hover:bg-brand-50 dark:hover:bg-brand-900/10'
                }`}
              >
                <span className="font-medium">{opt}</span>
                {isThisCorrect && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                {isThisWrong && <XCircle className="w-5 h-5 text-red-500" />}
              </button>
            );
          })}
        </div>
      )}

      {/* Explanation */}
      {showExplanation && (
        <div className={`mt-5 p-4 rounded-xl animate-fade-in ${isCorrect ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'}`}>
          <p className="font-semibold mb-1 flex items-center gap-2">
            {isCorrect ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : <XCircle className="w-5 h-5 text-red-500" />}
            {isCorrect ? 'சரி!' : 'தவறு!'}
          </p>
          <p className="text-sm text-ink-600 dark:text-ink-300">
            <span className="font-medium">சரியான பதில்:</span> {question.correctAnswer}
          </p>
          <p className="text-sm text-ink-600 dark:text-ink-300 mt-1">
            <span className="font-medium">விளக்கம்:</span> {question.explanation}
          </p>
        </div>
      )}

      {/* Navigation */}
      {isAnswered && (
        <div className="flex justify-between mt-6 animate-fade-in">
          <button onClick={handlePrev} disabled={current === 0} className="btn-secondary">
            <ChevronLeft className="w-5 h-5" />
            முந்தைய
          </button>
          <button onClick={handleNext} className="btn-primary">
            {current === total - 1 ? 'முடிக்க' : 'அடுத்த'}
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
