import { useParams, Link } from '@tanstack/react-router';
import { getLesson } from '@/data/lessons';
import { getCourse } from '@/data/courses';
import { LessonContent } from '@/components/LessonContent';
import { useProgress } from '@/hooks/useProgress';
import { getLessonsForCourse } from '@/data/lessons';

export function LessonPage() {
  const { lessonId } = useParams({ from: '/lesson/$lessonId' });
  const lesson = getLesson(lessonId);
  const course = lesson ? getCourse(lesson.courseId) : undefined;
  const { isLessonCompleted, markLessonCompleted, unmarkLessonCompleted, isQuizPassed, getLessonQuizScore } = useProgress();
  const allLessons = lesson ? getLessonsForCourse(lesson.courseId) : [];
  const completedCount = lesson ? allLessons.filter((l) => isLessonCompleted(l.id)).length : 0;

  if (!lesson || !course) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">பாடம் கிடைக்கவில்லை</h1>
        <Link to="/" className="btn-primary">முகப்புக்கு செல்</Link>
      </div>
    );
  }

  const isCompleted = isLessonCompleted(lesson.id);
  const quizPassed = isQuizPassed(lesson.id);
  const quizScore = getLessonQuizScore(lesson.id) ?? 0;

  return (
    <LessonContent
      lesson={lesson}
      courseId={course.id}
      courseTitle={course.title}
      isCompleted={isCompleted}
      onMarkCompleted={() => {
        if (isCompleted) unmarkLessonCompleted(lesson.id);
        else markLessonCompleted(lesson.id);
      }}
      totalLessons={allLessons.length}
      completedCount={completedCount}
      quizPassed={quizPassed}
      quizScore={quizScore}
    />
  );
}
