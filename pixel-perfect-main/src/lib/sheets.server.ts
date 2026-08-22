/**
 * Server-only Google Sheets access for the TamilMathi Admin Portal.
 *
 * Credentials and the Sheet ID are read from environment secrets at call time
 * and are never exposed to the browser:
 *   GOOGLE_SHEET_ID              – the spreadsheet id
 *   GOOGLE_SERVICE_ACCOUNT_EMAIL – service account client_email
 *   GOOGLE_PRIVATE_KEY           – service account private_key (PEM)
 *   GOOGLE_SHEET_TAB             – optional, defaults to "Sheet1"
 */

const SHEETS_API = 'https://sheets.googleapis.com/v4/spreadsheets';

export interface SheetsConfig {
  sheetId: string;
  email: string;
  privateKey: string;
  tab: string;
}

export function readConfig(): SheetsConfig | null {
  const sheetId = process.env['GOOGLE_SHEET_ID'];
  const email = process.env['GOOGLE_SERVICE_ACCOUNT_EMAIL'];
  const privateKey = process.env['GOOGLE_PRIVATE_KEY'];
  if (!sheetId || !email || !privateKey) return null;
  return {
    sheetId,
    email,
    privateKey: privateKey.replace(/\\n/g, '\n'),
    tab: process.env['GOOGLE_SHEET_TAB'] ?? 'Sheet1',
  };
}

function b64url(input: ArrayBuffer | string): string {
  const bytes = typeof input === 'string' ? new TextEncoder().encode(input) : new Uint8Array(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function pemToPkcs8(pem: string): ArrayBuffer {
  const body = pem.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
  const raw = atob(body);
  const buf = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) buf[i] = raw.charCodeAt(i);
  return buf.buffer;
}

async function getAccessToken(cfg: SheetsConfig, scope: string): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = b64url(
    JSON.stringify({
      iss: cfg.email,
      scope,
      aud: 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now,
    }),
  );
  const key = await crypto.subtle.importKey(
    'pkcs8',
    pemToPkcs8(cfg.privateKey),
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const signature = await crypto.subtle.sign(
    'RSASSA-PKCS1-v1_5',
    key,
    new TextEncoder().encode(`${header}.${claim}`),
  );
  const assertion = `${header}.${claim}.${b64url(signature)}`;

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
  });
  if (!res.ok) throw new Error(`Google auth failed (${res.status})`);
  return ((await res.json()) as { access_token: string }).access_token;
}

/** Reads the full sheet as a matrix of strings. */
export async function readSheet(cfg: SheetsConfig): Promise<string[][]> {
  const token = await getAccessToken(cfg, 'https://www.googleapis.com/auth/spreadsheets.readonly');
  const res = await fetch(`${SHEETS_API}/${cfg.sheetId}/values/${cfg.tab}!A1:H10000`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`Sheets read failed (${res.status})`);
  const json = (await res.json()) as { values?: string[][] };
  return json.values ?? [];
}

/** Appends or updates a single progress row (matched by User ID + Course). */
export async function upsertRow(cfg: SheetsConfig, row: string[]): Promise<'inserted' | 'updated'> {
  const token = await getAccessToken(cfg, 'https://www.googleapis.com/auth/spreadsheets');
  const values = await readSheet(cfg);
  const index = values.findIndex((r, i) => i > 0 && r[0] === row[0] && r[4] === row[4]);

  if (index > 0) {
    const range = `${cfg.tab}!A${index + 1}:H${index + 1}`;
    const res = await fetch(`${SHEETS_API}/${cfg.sheetId}/values/${range}?valueInputOption=USER_ENTERED`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ values: [row] }),
    });
    if (!res.ok) throw new Error(`Sheets update failed (${res.status})`);
    return 'updated';
  }

  const res = await fetch(
    `${SHEETS_API}/${cfg.sheetId}/values/${cfg.tab}!A1:H1:append?valueInputOption=USER_ENTERED`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ values: [row] }),
    },
  );
  if (!res.ok) throw new Error(`Sheets append failed (${res.status})`);
  return 'inserted';
}
