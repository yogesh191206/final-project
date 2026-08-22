import { useParams, Link } from '@tanstack/react-router';
import { useState } from 'react';
import { Award, Printer, Lock } from 'lucide-react';
import { getCourse } from '@/data/courses';
import { getLessonsForCourse } from '@/data/lessons';
import { useProgress } from '@/hooks/useProgress';
import { useAuth } from '@/hooks/useAuth';
import { Breadcrumb } from '@/components/Breadcrumb';
import logoUrl from '@/assets/tamilmathi-logo.png';

export function CertificatePage() {
  const { courseId } = useParams({ from: '/certificate/$courseId' });
  const course = getCourse(courseId);
  const lessons = getLessonsForCourse(courseId);
  const { isLessonCompleted } = useProgress();
  const { user } = useAuth();
  const [name, setName] = useState('');

  if (!course) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">பாடநெறி கிடைக்கவில்லை</h1>
        <Link to="/" className="btn-primary">முகப்புக்கு செல்</Link>
      </div>
    );
  }

  const completedCount = lessons.filter((l) => isLessonCompleted(l.id)).length;
  const eligible = lessons.length > 0 && completedCount === lessons.length;
  const displayName = name.trim() || user?.name || 'மாணவர்';
  const verificationId = `TMTC-${courseId.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6)}-${Array.from(displayName + courseId)
    .reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 99991, 7)
    .toString(36)
    .toUpperCase()
    .padStart(5, '0')}`;
  const today = new Date().toLocaleDateString('ta-IN', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
      <Breadcrumb items={[
        { label: course.title, to: '/course/$courseId', params: { courseId } },
        { label: 'சான்றிதழ்' },
      ]} />

      <h1 className="text-2xl sm:text-3xl font-bold mt-4 mb-6 flex items-center gap-2">
        <Award className="w-7 h-7 text-amber-500" />
        சான்றிதழ்
        <span className="text-base font-normal text-ink-500 dark:text-ink-400">Certificate</span>
      </h1>

      {!eligible ? (
        <div className="card p-6 flex items-start gap-3">
          <Lock className="w-6 h-6 text-ink-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-medium">சான்றிதழ் பூட்டப்பட்டுள்ளது</p>
            <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">
              அனைத்து {lessons.length} பாடங்களையும் முடித்த பிறகு சான்றிதழ் திறக்கும். தற்போது {completedCount}/{lessons.length} முடிந்துள்ளது.
            </p>
            <Link to="/course/$courseId" params={{ courseId }} className="btn-primary mt-4 inline-flex">
              பாடநெறிக்கு திரும்பு
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="card p-4 mb-6 print:hidden">
            <label className="block text-sm font-medium mb-1.5">
              சான்றிதழில் இடம்பெறும் பெயர் <span className="text-ink-400 font-normal">Name on certificate</span>
            </label>
            <div className="flex flex-wrap gap-3">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={user?.name || 'உங்கள் முழு பெயர்'}
                className="input flex-1 min-w-[12rem]"
              />
              <button onClick={() => window.print()} className="btn-primary">
                <Printer className="w-5 h-5" />
                பதிவிறக்கம் / அச்சிடு
              </button>
            </div>
          </div>

          <div
            id="certificate"
            className="relative w-full aspect-[1414/1000] rounded-xl overflow-hidden shadow-lg bg-white"
            style={{ colorScheme: 'light' }}
          >
            {/* Blue decorative frame */}
            <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg,#eff5ff 0%,#ffffff 45%,#eaf1ff 100%)' }} />
            <div className="absolute inset-[1.5%] rounded-lg" style={{ border: '0.6vw solid #1e3a8a' }} />
            <div className="absolute inset-[3.2%] rounded-md" style={{ border: '0.15vw solid #3b82f6' }} />
            {/* Corner ornaments */}
            {[
              'top-[3.6%] left-[3.6%]',
              'top-[3.6%] right-[3.6%]',
              'bottom-[3.6%] left-[3.6%]',
              'bottom-[3.6%] right-[3.6%]',
            ].map((pos) => (
              <div
                key={pos}
                className={`absolute ${pos} w-[6%] aspect-square rounded-full`}
                style={{ background: 'radial-gradient(circle,#bfdbfe 0%,rgba(191,219,254,0) 70%)' }}
              />
            ))}

            <div className="absolute inset-0 flex flex-col items-center px-[9%] py-[4%] text-center">
              <img
                src={logoUrl}
                alt="தமிழ்மதி சின்னம்"
                className="w-[13%] aspect-square rounded-full object-contain"
              />
              <p className="mt-[0.8%] text-[1.05vw] tracking-[0.3em] font-semibold" style={{ color: '#1e3a8a' }}>
                TAMILMATHI
              </p>

              <h2 className="mt-[1.6%] text-[3vw] font-bold leading-none" style={{ color: '#1e3a8a', fontFamily: 'Georgia, serif' }}>
                CERTIFICATE OF EXCELLENCE
              </h2>
              <p className="mt-[1%] text-[1.05vw]" style={{ color: '#475569' }}>This is to certify that</p>

              <p className="mt-[1.2%] text-[2.6vw] font-bold" style={{ color: '#b45309' }}>{displayName}</p>

              <p className="mt-[1%] text-[1.05vw]" style={{ color: '#475569' }}>
                has successfully completed the comprehensive course
              </p>
              <p className="mt-[0.8%] text-[1.7vw] font-bold" style={{ color: '#1d4ed8' }}>{course.title}</p>
              <p className="text-[1.1vw] font-semibold tracking-wide" style={{ color: '#1e3a8a' }}>
                {(course.titleEn ?? '').toUpperCase()}
              </p>
              <p className="mt-[1%] text-[1vw]" style={{ color: '#475569' }}>
                Date of Completion: {today}
              </p>

              <div className="mt-auto w-full flex items-end justify-between">
                <div className="text-center px-[1.4%] py-[0.7%] rounded" style={{ border: '0.1vw solid #1e3a8a' }}>
                  <p className="text-[0.95vw] font-semibold" style={{ color: '#1e3a8a' }}>Verification ID</p>
                  <p className="text-[0.8vw]" style={{ color: '#475569' }}>{verificationId}</p>
                </div>
                <img
                  src={logoUrl}
                  alt=""
                  aria-hidden
                  className="w-[8%] aspect-square rounded-full object-contain opacity-80"
                />
                <div className="text-center">
                  <p className="text-[1.3vw] italic" style={{ color: '#1e3a8a', fontFamily: 'Georgia, serif' }}>Yogesh</p>
                  <div className="w-full" style={{ borderTop: '0.1vw solid #1e3a8a' }} />
                  <p className="text-[0.85vw] tracking-widest" style={{ color: '#475569' }}>DIRECTOR, TAMILMATHI</p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
