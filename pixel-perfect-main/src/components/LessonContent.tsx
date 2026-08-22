import { Link } from '@tanstack/react-router';
import { ChevronLeft, ChevronRight, CheckCircle2, Circle, BookOpen, Target, Lightbulb, Code2, Globe, PencilLine, HelpCircle, FileQuestion, FileText, CheckSquare, ListChecks, PenLine, Trophy, Lock, ArrowRight, Volume2, Pause, Play, Square, Loader2 } from 'lucide-react';
import type { Lesson } from '@/types';
import { Breadcrumb } from './Breadcrumb';
import { ProgressBar } from './ProgressBar';
import { useLessonAudio } from '@/hooks/useLessonAudio';


interface LessonContentProps {
  lesson: Lesson;
  courseId: string;
  courseTitle: string;
  isCompleted: boolean;
  onMarkCompleted: () => void;
  totalLessons: number;
  completedCount: number;
  quizPassed?: boolean;
  quizScore?: number;
}

export function LessonContent({
  lesson,
  courseId,
  courseTitle,
  isCompleted,
  onMarkCompleted,
  totalLessons,
  completedCount,
  quizPassed,
  quizScore,
}: LessonContentProps) {
  const prevLesson = lesson.number > 1 ? `${courseId}-l${lesson.number - 1}` : null;
  const nextLesson = lesson.number < totalLessons ? `${courseId}-l${lesson.number + 1}` : null;
  const progress = Math.round((completedCount / totalLessons) * 100);

  const audioText = [
    lesson.title,
    lesson.introduction,
    lesson.notes,
    ...lesson.explanation,
    lesson.summary,
    ...lesson.keyPoints,
  ].join('. ');

  const audio = useLessonAudio(audioText);


  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
      <Breadcrumb
        items={[
          { label: courseTitle, to: '/course/$courseId', params: { courseId } },
          { label: `பாடம் ${lesson.number}` },
        ]}
      />

      {/* Header */}
      <div className="mt-4 mb-6">
        <div className="flex items-center gap-3 mb-2">
          <span className="badge bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300">பாடம் {lesson.number}</span>
          {isCompleted && (
            <span className="badge bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300">
              <CheckCircle2 className="w-3.5 h-3.5" /> முடிந்தது
            </span>
          )}
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">{lesson.title}</h1>
        <p className="text-ink-500 dark:text-ink-400">{lesson.titleEn}</p>
      </div>

      {/* Progress */}
      <div className="mb-8">
        <ProgressBar value={progress} showLabel />
      </div>

      {/* Voice audio */}
      <div className="mb-8 p-4 rounded-xl bg-ink-50 dark:bg-ink-900 border border-ink-200 dark:border-ink-800">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <Volume2 className="w-5 h-5 text-brand-600 dark:text-brand-400" />
            <div>
              <p className="font-medium text-sm">பாட ஒலி வடிவம்</p>
              <p className="text-xs text-ink-500 dark:text-ink-400">
                Listen to this lesson · {audio.usingFallback ? 'உலாவி குரல்' : 'இயற்கையான தமிழ் ஆசிரியர் குரல்'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {audio.status === 'loading' ? (
              <button disabled className="btn-primary opacity-70">
                <Loader2 className="w-5 h-5 animate-spin" /> தயாராகிறது...
              </button>
            ) : audio.status === 'idle' ? (
              <button onClick={() => void audio.play()} className="btn-primary">
                <Play className="w-5 h-5" /> கேளுங்கள்
              </button>
            ) : (
              <>
                <button
                  onClick={() => (audio.status === 'paused' ? audio.resume() : audio.pause())}
                  className="btn-outline"
                >
                  {audio.status === 'paused' ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
                  {audio.status === 'paused' ? 'தொடர்' : 'இடைநிறுத்து'}
                </button>
                <button onClick={audio.stop} className="btn-outline">
                  <Square className="w-4 h-4" /> நிறுத்து
                </button>
              </>
            )}
          </div>
        </div>
        {(audio.status === 'playing' || audio.status === 'paused') && (
          <div className="mt-3 h-1.5 rounded-full bg-ink-200 dark:bg-ink-800 overflow-hidden">
            <div
              className="h-full bg-brand-600 dark:bg-brand-400 transition-all duration-300"
              style={{ width: `${audio.progress}%` }}
            />
          </div>
        )}
        {audio.error && (
          <p className="mt-2 text-xs text-red-600 dark:text-red-400">{audio.error}</p>
        )}
      </div>




      {/* Introduction */}
      <Section icon={<BookOpen className="w-5 h-5" />} title="அறிமுகம்">
        <p className="prose-tamil">{lesson.introduction}</p>
      </Section>

      {/* Objectives */}
      <Section icon={<Target className="w-5 h-5" />} title="குறிக்கோள்கள்">
        <ul className="space-y-2">
          {lesson.objectives.map((obj, i) => (
            <li key={i} className="flex items-start gap-2 text-ink-700 dark:text-ink-300">
              <CheckSquare className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
              <span>{obj}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Notes */}
      <Section icon={<FileText className="w-5 h-5" />} title="முழுமையான குறிப்புகள்">
        <div className="prose-tamil whitespace-pre-line">{lesson.notes}</div>
      </Section>

      {/* Step-by-step explanation */}
      <Section icon={<ListChecks className="w-5 h-5" />} title="படிப்படியான விளக்கம்">
        <ol className="space-y-3">
          {lesson.explanation.map((step, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-full bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 flex items-center justify-center font-semibold text-sm shrink-0">
                {i + 1}
              </span>
              <span className="text-ink-700 dark:text-ink-300 pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      </Section>

      {/* Real-world examples */}
      <Section icon={<Globe className="w-5 h-5" />} title="நிஜ உலக உதாரணங்கள்">
        <div className="grid gap-4">
          {lesson.examples.map((ex, i) => (
            <div key={i} className="p-4 rounded-xl bg-ink-50 dark:bg-ink-900 border border-ink-200 dark:border-ink-800">
              <h4 className="font-semibold mb-1">{ex.title}</h4>
              <p className="text-sm text-ink-600 dark:text-ink-400">{ex.content}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Code examples */}
      {lesson.codeExamples.length > 0 && (
        <Section icon={<Code2 className="w-5 h-5" />} title="குறியீடு உதாரணங்கள்">
          <div className="grid gap-4">
            {lesson.codeExamples.map((ce, i) => (
              <div key={i} className="rounded-xl overflow-hidden border border-ink-200 dark:border-ink-800">
                <div className="bg-ink-800 dark:bg-ink-900 px-4 py-2 text-sm text-ink-300 font-mono">{ce.language}</div>
                <pre className="bg-ink-950 text-ink-100 p-4 overflow-x-auto text-sm"><code>{ce.code}</code></pre>
                <div className="p-4 bg-ink-50 dark:bg-ink-900">
                  <p className="text-sm font-semibold mb-1 text-ink-700 dark:text-ink-300">வெளியீடு:</p>
                  <pre className="text-sm text-green-600 dark:text-green-400 font-mono whitespace-pre-wrap">{ce.output}</pre>
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Practice */}
      <Section icon={<PencilLine className="w-5 h-5" />} title="பயிற்சி">
        <ul className="space-y-2">
          {lesson.practice.map((p, i) => (
            <li key={i} className="flex items-start gap-2 text-ink-700 dark:text-ink-300">
              <PenLine className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Assignment */}
      <Section icon={<FileText className="w-5 h-5" />} title="வகை அளிப்பு">
        <div className="p-4 rounded-xl bg-brand-50 dark:bg-brand-900/10 border border-brand-200 dark:border-brand-800">
          <p className="text-ink-700 dark:text-ink-300">{lesson.assignment}</p>
        </div>
      </Section>

      {/* Interview questions */}
      <Section icon={<HelpCircle className="w-5 h-5" />} title="நேர்முக கேள்விகள்">
        <div className="space-y-3">
          {lesson.interviewQuestions.map((q, i) => (
            <div key={i} className="p-3 rounded-lg bg-ink-50 dark:bg-ink-900 border border-ink-200 dark:border-ink-800">
              <p className="font-medium text-ink-800 dark:text-ink-200"><span className="text-brand-600 dark:text-brand-400">Q{i + 1}.</span> {q}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQs */}
      <Section icon={<FileQuestion className="w-5 h-5" />} title="அடிக்கடி கேட்கப்படும் கேள்விகள்">
        <div className="space-y-4">
          {lesson.faqs.map((faq, i) => (
            <div key={i} className="border-l-4 border-brand-400 dark:border-brand-600 pl-4">
              <p className="font-semibold text-ink-800 dark:text-ink-200 mb-1">{faq.q}</p>
              <p className="text-ink-600 dark:text-ink-400 text-sm">{faq.a}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Summary */}
      <Section icon={<FileText className="w-5 h-5" />} title="சுருக்கம்">
        <p className="prose-tamil">{lesson.summary}</p>
      </Section>

      {/* Key points */}
      <Section icon={<Lightbulb className="w-5 h-5" />} title="முக்ய புள்ளிகள்">
        <ul className="space-y-2">
          {lesson.keyPoints.map((kp, i) => (
            <li key={i} className="flex items-start gap-2 text-ink-700 dark:text-ink-300">
              <Circle className="w-2 h-2 fill-brand-500 text-brand-500 shrink-0 mt-2" />
              <span>{kp}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Mark completed */}
      <div className="mt-8 p-5 rounded-xl bg-ink-50 dark:bg-ink-900 border border-ink-200 dark:border-ink-800 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          {isCompleted ? (
            <>
              <CheckCircle2 className="w-6 h-6 text-green-500" />
              <span className="font-medium">இந்த பாடம் முடிந்தது</span>
            </>
          ) : (
            <>
              <Circle className="w-6 h-6 text-ink-400" />
              <span className="font-medium">பாடம் முடிந்ததா?</span>
            </>
          )}
        </div>
        <button
          onClick={onMarkCompleted}
          className={isCompleted ? 'btn-outline' : 'btn-primary'}
        >
          {isCompleted ? 'முடிந்ததை நீக்கு' : 'முடிந்ததாக குறி'}
        </button>
      </div>

      {/* Quiz CTA — unlocks after lesson completion */}
      <div className={`mt-6 p-5 rounded-xl border-2 flex items-center justify-between flex-wrap gap-4 transition-colors ${isCompleted ? 'border-brand-300 dark:border-brand-700 bg-brand-50 dark:bg-brand-900/10' : 'border-ink-200 dark:border-ink-800 bg-ink-50 dark:bg-ink-900 opacity-70'}`}>
        <div className="flex items-center gap-3">
          {isCompleted ? (
            quizPassed ? <Trophy className="w-6 h-6 text-amber-500" /> : <HelpCircle className="w-6 h-6 text-brand-600 dark:text-brand-400" />
          ) : (
            <Lock className="w-6 h-6 text-ink-400" />
          )}
          <div>
            <p className="font-medium">{isCompleted ? `வினாடி வினா ${lesson.number} / ${totalLessons}` : 'வினாடி வினா பூட்டப்பட்டுள்ளது'}</p>
            <p className="text-sm text-ink-500 dark:text-ink-400">{isCompleted ? '10 கேள்விகள் — 60% தேர்ச்சி தேவை' : 'பாடம் முடித்த பிறகு திறக்கும்'}</p>
          </div>
        </div>
        {isCompleted ? (
          <Link to="/course/$courseId/lesson/$lessonNumber/quiz" params={{ courseId, lessonNumber: String(lesson.number) }} className="btn-primary">
            {quizPassed ? 'மீண்டும் எழுது' : 'வினாடி வினா எழுது'}
            <ArrowRight className="w-5 h-5" />
          </Link>
        ) : (
          <span className="text-sm text-ink-400">பூட்டப்பட்டது</span>
        )}
      </div>

      {/* Prev / Next */}
      <div className="flex justify-between mt-8 gap-4">
        {prevLesson ? (
          <Link to="/lesson/$lessonId" params={{ lessonId: prevLesson }} className="btn-outline flex-1">
            <ChevronLeft className="w-5 h-5" />
            முந்தைய பாடம்
          </Link>
        ) : <div className="flex-1" />}
        {nextLesson ? (
          <Link to="/lesson/$lessonId" params={{ lessonId: nextLesson }} className="btn-primary flex-1">
            அடுத்த பாடம்
            <ChevronRight className="w-5 h-5" />
          </Link>
        ) : (
          <Link to="/course/$courseId/lesson/$lessonNumber/quiz" params={{ courseId, lessonNumber: String(lesson.number) }} className="btn-primary flex-1">
            இறுதி வினாடி வினா
            <ChevronRight className="w-5 h-5" />
          </Link>
        )}
      </div>
    </div>
  );
}

function Section({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="flex items-center gap-2 text-xl font-bold mb-3">
        <span className="text-brand-600 dark:text-brand-400">{icon}</span>
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}
