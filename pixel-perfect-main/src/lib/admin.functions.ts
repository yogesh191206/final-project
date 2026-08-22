import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export interface AdminRow {
  userId: string;
  email: string;
  finishedCourses: number;
  certificates: number;
  course: string;
  lessonsCompleted: number;
  totalLessons: number;
  status: string;
}

const ProgressInput = z.object({
  userId: z.string().min(1).max(120),
  email: z.string().email(),
  finishedCourses: z.number().int().min(0).max(10000),
  certificates: z.number().int().min(0).max(10000),
  course: z.string().min(1).max(200),
  lessonsCompleted: z.number().int().min(0).max(10000),
  totalLessons: z.number().int().min(0).max(10000),
  status: z.enum(['In Progress', 'Completed']),
});

/** Reads the live Google Sheet used as the single source of truth. */
export const getAdminAnalytics = createServerFn({ method: 'GET' }).handler(async () => {
  const { readConfig, readSheet } = await import('./sheets.server');
  const cfg = readConfig();
  if (!cfg) return { configured: false as const, rows: [] as AdminRow[], error: null as string | null };

  try {
    const values = await readSheet(cfg);
    const rows: AdminRow[] = values.slice(1).filter((r) => r[0] || r[1]).map((r) => ({
      userId: r[0] ?? '',
      email: r[1] ?? '',
      finishedCourses: Number(r[2] ?? 0) || 0,
      certificates: Number(r[3] ?? 0) || 0,
      course: r[4] ?? '',
      lessonsCompleted: Number(r[5] ?? 0) || 0,
      totalLessons: Number(r[6] ?? 0) || 0,
      status: r[7] ?? '',
    }));
    return { configured: true as const, rows, error: null as string | null };
  } catch (err) {
    return { configured: true as const, rows: [] as AdminRow[], error: (err as Error).message };
  }
});

/** Called by the user app on login / lesson / course / certificate events. */
export const syncUserProgress = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => ProgressInput.parse(input))
  .handler(async ({ data }) => {
    const { readConfig, upsertRow } = await import('./sheets.server');
    const cfg = readConfig();
    if (!cfg) return { ok: false as const, reason: 'not-configured' as const };
    const result = await upsertRow(cfg, [
      data.userId,
      data.email,
      String(data.finishedCourses),
      String(data.certificates),
      data.course,
      String(data.lessonsCompleted),
      String(data.totalLessons),
      data.status,
    ]);
    return { ok: true as const, result };
  });
