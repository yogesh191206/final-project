import { Link } from '@tanstack/react-router';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Flame,
  Trophy,
  Users,
  BookOpen,
  Sparkles,
  GraduationCap,
  Languages,
  BadgeCheck,
  Play,
  Star,
  Quote,
} from 'lucide-react';
import { categories, getCategoryByOrder } from '@/data/categories';
import { CategoryCard } from '@/components/CategoryCard';
import { courses } from '@/data/courses';
import { CourseCard } from '@/components/CourseCard';
import { useStreak } from '@/hooks/useStreak';
import { MobileHome } from '@/components/MobileHome';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HomePage() {
  const { streak } = useStreak();
  const featuredCourses = courses.filter((c) =>
    ['html', 'python', 'ai-basics', 'savings', 'cholas', 'tamil-basics'].includes(c.id)
  );

  const stats = [
    { label: 'பாடநெறிகள்', value: courses.length, icon: BookOpen },
    { label: 'பாடங்கள்', value: courses.length * 10, icon: Sparkles },
    { label: 'பிரிவுகள்', value: categories.length, icon: Trophy },
    { label: 'வினாக்கள்', value: courses.length * 100, icon: Users },
  ];

  const features = [
    {
      icon: Languages,
      title: 'முழுக்க முழுக்க தமிழில்',
      text: 'ஒவ்வொரு பாடமும் எளிய, தெளிவான தமிழில் — ஆங்கிலம் தெரியாவிட்டாலும் கற்கலாம்.',
      color: 'from-brand-600 to-sky-brand-500',
    },
    {
      icon: GraduationCap,
      title: 'கட்டமைக்கப்பட்ட பாடநெறிகள்',
      text: 'ஆரம்பம் முதல் மேம்பட்ட நிலை வரை படிப்படியான பாடங்கள், உதாரணங்கள், பயிற்சிகள்.',
      color: 'from-sky-brand-500 to-accent-teal-500',
    },
    {
      icon: BadgeCheck,
      title: 'வினாடி வினா & முன்னேற்றம்',
      text: 'ஒவ்வொரு பாடத்திற்கும் வினாக்கள், தினசரி streak, முன்னேற்ற கண்காணிப்பு.',
      color: 'from-accent-teal-500 to-brand-600',
    },
  ];

  const steps = [
    { n: '01', t: 'பிரிவைத் தேர்வு செய்', d: 'நிரலாக்கம், வரலாறு, நிதி, AI — உங்களுக்குப் பிடித்ததைத் தேர்வு செய்யுங்கள்.' },
    { n: '02', t: 'பாடங்களைக் கற்', d: 'உதாரணங்கள், குறியீடு, வழக்கு ஆய்வுகளுடன் படிப்படியாகக் கற்றுக்கொள்ளுங்கள்.' },
    { n: '03', t: 'வினாடி வினா எழுது', d: 'ஒவ்வொரு பாடத்திற்கும் பிறகு வினாக்கள் மூலம் உங்கள் அறிவைச் சோதியுங்கள்.' },
    { n: '04', t: 'முன்னேற்றத்தைக் காண்', d: 'டாஷ்போர்டில் streak, மதிப்பெண், முடித்த பாடங்களைக் கண்காணியுங்கள்.' },
  ];

  const testimonials = [
    { name: 'அருண் குமார்', role: 'மாணவர், கோவை', text: 'ஆங்கிலத்தில் புரியாத நிரலாக்கத்தை தமிழில் படித்து இப்போது நானே வலைத்தளம் உருவாக்குகிறேன்.' },
    { name: 'மீனா ராஜ்', role: 'ஆசிரியை, மதுரை', text: 'நிதிப் பாடங்கள் மிக எளிமையாக இருக்கின்றன. என் மாணவர்களுக்கும் பரிந்துரைக்கிறேன்.' },
    { name: 'சதீஷ் பாலா', role: 'பணியாளர், சென்னை', text: 'தினசரி 20 நிமிடம் — streak வைத்திருப்பது கற்றலை பழக்கமாக்கியது.' },
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Mobile app-style home (reference design) */}
      <div className="md:hidden">
        <MobileHome />
      </div>
      <div className="hidden md:block">
      {/* ================= Hero ================= */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-brand-50 via-white to-accent-teal-300/10 dark:from-ink-900 dark:via-ink-900 dark:to-ink-950" />
        <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 animate-blob rounded-full bg-brand-500/20 blur-3xl dark:bg-brand-600/20" />
        <div className="pointer-events-none absolute -right-16 top-24 h-80 w-80 animate-blob rounded-full bg-accent-teal-400/20 blur-3xl [animation-delay:3s]" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            {streak > 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-6 inline-flex items-center gap-2 rounded-full bg-warn-500/10 px-4 py-2 text-warn-500 ring-1 ring-warn-500/25"
              >
                <Flame className="h-4 w-4" />
                <span className="text-sm font-semibold">{streak} நாட்கள் streak!</span>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-brand-700 dark:text-brand-300"
              >
                <Sparkles className="h-4 w-4" />
                <span className="text-sm font-semibold">100% இலவசம் · {courses.length}+ பாடநெறிகள்</span>
              </motion.div>
            )}

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl"
            >
              தமிழில் கற்பதற்கான <br className="hidden sm:block" />
              <span className="text-gradient">நவீன தளம்</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mx-auto mb-9 max-w-2xl text-base leading-relaxed text-ink-600 dark:text-ink-300 sm:text-lg"
            >
              குறியீடு, வரலாறு, நிதி, AI, தொழில், பாரம்பரிய அறிவு — எல்லாம் எளிய தமிழில். பாடங்கள்,
              வினாடி வினா, முன்னேற்ற கண்காணிப்பு மற்றும் பல.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-col justify-center gap-3 sm:flex-row sm:gap-4"
            >
              <Link to="/signup" className="btn-primary px-8 py-3.5 text-base">
                இலவசமாக தொடங்குங்கள்
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/category/$slug" params={{ slug: 'coding' }} className="btn-outline px-8 py-3.5 text-base">
                <Play className="h-4.5 w-4.5" />
                பாடநெறிகளை பார்க்க
              </Link>
            </motion.div>

            <div className="mt-6 flex items-center justify-center gap-1.5 text-sm text-ink-500 dark:text-ink-400">
              <div className="flex">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-current text-warn-500" />
                ))}
              </div>
              <span className="ml-1 font-medium">4.9/5 — கற்றவர்களின் மதிப்பீடு</span>
            </div>
          </div>

          {/* Stats */}
          <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {stats.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={i} delay={i * 0.08}>
                  <div className="glass-card group h-full p-5 text-center hover:-translate-y-1 hover:shadow-lift">
                    <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-linear-to-br from-brand-600 to-sky-brand-500 text-white shadow-lift transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-6 w-6" />
                    </div>
                    <p className="text-2xl font-extrabold sm:text-3xl">{s.value}+</p>
                    <p className="mt-0.5 text-xs font-medium text-ink-500 dark:text-ink-400 sm:text-sm">{s.label}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= Features ================= */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <Reveal className="mb-10 text-center">
          <h2 className="section-title">ஏன் தமிழ்மதி?</h2>
          <p className="section-sub mx-auto max-w-xl">தரமான கல்வி தாய்மொழியில் கிடைக்க வேண்டும் — அதுவே எங்கள் நோக்கம்.</p>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <Reveal key={i} delay={i * 0.1}>
                <div className="card card-hover group h-full p-7">
                  <div className={`mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-linear-to-br ${f.color} text-white shadow-lift transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}>
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-500 dark:text-ink-400">{f.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ================= Categories ================= */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <Reveal className="mb-8">
          <h2 className="section-title">பிரிவுகள்</h2>
          <p className="section-sub">உங்கள் ஆர்வத்திற்கேற்ற பிரிவைத் தேர்ந்தெடுங்கள்.</p>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {getCategoryByOrder().map((cat, i) => (
            <Reveal key={cat.slug} delay={Math.min(i * 0.05, 0.3)}>
              <CategoryCard category={cat} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= Featured courses ================= */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <Reveal className="mb-8 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
          <div className="min-w-0">
            <h2 className="section-title">சிறப்பு பாடநெறிகள்</h2>
            <p className="section-sub">அதிகம் கற்கப்படும் பாடநெறிகள்.</p>
          </div>
          <Link
            to="/category/$slug"
            params={{ slug: 'coding' }}
            className="flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400"
          >
            அனைத்தையும் <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCourses.map((c, i) => (
            <Reveal key={c.id} delay={Math.min(i * 0.06, 0.3)}>
              <CourseCard course={c} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= How it works ================= */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <Reveal className="mb-10 text-center">
          <h2 className="section-title">எப்படி கற்பது?</h2>
          <p className="section-sub mx-auto max-w-xl">நான்கு எளிய படிகளில் உங்கள் கற்றல் பயணம்.</p>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <div className="card card-hover relative h-full overflow-hidden p-6">
                <span className="pointer-events-none absolute -right-2 -top-4 text-6xl font-extrabold text-brand-500/10 dark:text-brand-400/10">
                  {s.n}
                </span>
                <div className="mb-4 h-1 w-10 rounded-full bg-linear-to-r from-brand-600 to-accent-teal-500" />
                <h3 className="mb-2 text-base font-bold">{s.t}</h3>
                <p className="text-sm leading-relaxed text-ink-500 dark:text-ink-400">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= Testimonials ================= */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <Reveal className="mb-8 text-center">
          <h2 className="section-title">கற்றவர்கள் சொல்வது</h2>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <div className="glass-card h-full p-7 hover:-translate-y-1 hover:shadow-lift">
                <Quote className="mb-4 h-7 w-7 text-brand-500/50" />
                <p className="mb-6 text-sm leading-relaxed text-ink-600 dark:text-ink-300">{t.text}</p>
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-linear-to-br from-brand-600 to-sky-brand-500 text-sm font-bold text-white">
                    {t.name.slice(0, 1)}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold">{t.name}</p>
                    <p className="truncate text-xs text-ink-400">{t.role}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-brand-700 via-brand-600 to-sky-brand-500 p-9 text-center sm:p-14">
            <div className="pointer-events-none absolute -left-10 -top-10 h-52 w-52 animate-float rounded-full bg-white/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-16 -right-8 h-64 w-64 animate-float-slow rounded-full bg-accent-teal-400/20 blur-2xl" />
            <div className="relative">
              <h2 className="mb-4 text-2xl font-extrabold text-white sm:text-4xl">
                இன்றே இணைந்து கற்க தொடங்குங்கள்
              </h2>
              <p className="mx-auto mb-8 max-w-xl text-sm text-brand-50 sm:text-base">
                உங்கள் கற்றல் பயணத்தை இன்று தொடங்குங்கள். அனைத்து பாடநெறிகளும் இலவசம்.
              </p>
              <div className="flex flex-col justify-center gap-3 sm:flex-row">
                <Link to="/signup" className="btn bg-white px-8 py-3.5 text-base text-brand-700 shadow-lift hover:bg-brand-50 active:scale-95">
                  பதிவு செய்யுங்கள்
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link to="/quiz" className="btn border border-white/40 px-8 py-3.5 text-base text-white hover:bg-white/10 active:scale-95">
                  வினாடி வினா முயற்சி
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
      </div>
    </div>
  );
}
