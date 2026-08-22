import { useMemo, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { Users, GraduationCap, Award, RefreshCw, Search, ShieldAlert, Loader2, X } from 'lucide-react';
import { getAdminAnalytics, type AdminRow } from '@/lib/admin.functions';
import { useAuth } from '@/hooks/useAuth';
import { Logo } from '@/components/Logo';

export function AdminPortalPage() {
  const { user } = useAuth();
  const fetchAnalytics = useServerFn(getAdminAnalytics);
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState('all');
  const [status, setStatus] = useState('all');
  const [selected, setSelected] = useState<string | null>(null);

  const { data, isFetching, refetch } = useQuery({
    queryKey: ['admin-analytics'],
    queryFn: () => fetchAnalytics(),
    enabled: user?.role === 'admin',
  });

  const rows: AdminRow[] = data?.rows ?? [];

  const courses = useMemo(() => Array.from(new Set(rows.map((r) => r.course).filter(Boolean))), [rows]);
  const filtered = useMemo(
    () =>
      rows.filter(
        (r) =>
          (!email || r.email.toLowerCase().includes(email.toLowerCase())) &&
          (course === 'all' || r.course === course) &&
          (status === 'all' || r.status === status),
      ),
    [rows, email, course, status],
  );

  const totals = useMemo(() => {
    const users = new Map<string, AdminRow>();
    for (const r of rows) if (!users.has(r.email)) users.set(r.email, r);
    return {
      users: users.size,
      finished: [...users.values()].reduce((a, r) => a + r.finishedCourses, 0),
      certificates: [...users.values()].reduce((a, r) => a + r.certificates, 0),
    };
  }, [rows]);

  const detail = selected ? rows.filter((r) => r.email === selected) : [];

  if (!user || user.role !== 'admin') {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <ShieldAlert className="mx-auto mb-4 h-16 w-16 text-red-500" />
        <h1 className="mb-4 text-2xl font-bold">அணுகல் மறுக்கப்பட்டது</h1>
        <p className="mb-4 text-ink-500 dark:text-ink-400">நிர்வாக போர்ட்டலை அணுக நிர்வாக கணக்கு தேவை.</p>
        <Link to="/login" className="btn-primary">உள்நுழையவும்</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <Logo showText={false} />
          <div className="min-w-0">
            <h1 className="truncate text-xl font-bold sm:text-2xl">தமிழ்மதி நிர்வாக போர்ட்டல்</h1>
            <p className="truncate text-xs text-ink-500 dark:text-ink-400">TamilMathi Admin Portal · Google Sheets</p>
          </div>
        </div>
        <button onClick={() => void refetch()} className="btn-primary shrink-0 px-4 py-2 text-sm">
          {isFetching ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
          Refresh
        </button>
      </header>

      {data && !data.configured && (
        <p className="mt-6 rounded-2xl border border-amber-300/60 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
          Google Sheet இணைப்பு இன்னும் அமைக்கப்படவில்லை. <code>GOOGLE_SHEET_ID</code>,{' '}
          <code>GOOGLE_SERVICE_ACCOUNT_EMAIL</code>, <code>GOOGLE_PRIVATE_KEY</code> ஆகிய secrets சேர்த்ததும் நேரடி
          தரவு இங்கே காட்டப்படும்.
        </p>
      )}
      {data?.error && (
        <p className="mt-6 rounded-2xl border border-red-300/60 bg-red-50 p-4 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
          {data.error}
        </p>
      )}

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { label: 'Total Users', value: totals.users, icon: Users },
          { label: 'Finished Courses', value: totals.finished, icon: GraduationCap },
          { label: 'Certificates', value: totals.certificates, icon: Award },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="card flex items-center gap-4 p-5">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-600 text-white">
              <Icon className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <p className="text-3xl font-bold text-brand-600 dark:text-brand-400">{value}</p>
              <p className="truncate text-sm text-ink-500 dark:text-ink-400">{label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
        <div className="relative min-w-0">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-400" />
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Search by user email"
            className="input pl-12"
          />
        </div>
        <select value={course} onChange={(e) => setCourse(e.target.value)} className="input sm:w-52">
          <option value="all">All courses</option>
          {courses.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="input sm:w-44">
          <option value="all">All status</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <div className="card mt-6 overflow-x-auto p-0">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-b border-ink-200 text-left dark:border-ink-800">
              {['User ID', 'User Email', 'Finished', 'Certificates', 'Course', 'Lessons', 'Status'].map((h) => (
                <th key={h} className="whitespace-nowrap px-4 py-3 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((r, i) => (
              <tr
                key={`${r.userId}-${r.course}-${i}`}
                onClick={() => setSelected(r.email)}
                className="cursor-pointer border-b border-ink-100 transition-colors hover:bg-ink-50 dark:border-ink-900 dark:hover:bg-ink-800/50"
              >
                <td className="px-4 py-3">{r.userId}</td>
                <td className="px-4 py-3">{r.email}</td>
                <td className="px-4 py-3">{r.finishedCourses}</td>
                <td className="px-4 py-3">{r.certificates}</td>
                <td className="px-4 py-3">{r.course}</td>
                <td className="px-4 py-3">{r.lessonsCompleted}/{r.totalLessons}</td>
                <td className="px-4 py-3">
                  <span className={`badge ${r.status === 'Completed' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300' : 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300'}`}>
                    {r.status || '—'}
                  </span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-ink-500 dark:text-ink-400">
                  {isFetching ? 'ஏற்றுகிறது...' : 'தரவு இல்லை.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4" onClick={() => setSelected(null)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[80vh] w-full overflow-y-auto rounded-t-3xl border border-ink-200 bg-white p-5 dark:border-ink-800 dark:bg-ink-900 sm:max-w-lg sm:rounded-3xl"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="min-w-0 truncate font-bold">{selected}</h2>
              <button onClick={() => setSelected(null)} aria-label="மூடு" className="shrink-0 rounded-xl p-1.5 hover:bg-ink-100 dark:hover:bg-ink-800">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-3">
              {detail.map((r, i) => {
                const pct = r.totalLessons ? Math.round((r.lessonsCompleted / r.totalLessons) * 100) : 0;
                return (
                  <div key={i} className="rounded-2xl border border-ink-200 p-4 dark:border-ink-800">
                    <div className="flex items-center justify-between gap-3">
                      <p className="min-w-0 truncate font-semibold">{r.course}</p>
                      <span className="shrink-0 text-xs text-ink-500 dark:text-ink-400">{r.lessonsCompleted}/{r.totalLessons}</span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-ink-100 dark:bg-ink-800">
                      <div className="h-full rounded-full bg-brand-600" style={{ width: `${pct}%` }} />
                    </div>
                    <p className="mt-2 text-xs text-ink-500 dark:text-ink-400">{r.status} · {pct}%</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
