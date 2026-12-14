export type StudioEvent = {
  id: string;
  category: string;
  title: string;
  startDate: string;
  endDate?: string;
  time?: string;
  venue?: string;
  location?: string;
  description?: string;
  imageUrl?: string;
  buttonText?: string;
  ticketUrl?: string;
};

const HEADERS = ['Event ID', 'Published', 'Event Category', 'Event Title', 'Start Date', 'End Date', 'Time', 'Venue', 'Location', 'Description', 'Image URL', 'Button Text', 'Ticket / Information URL'];
const CATEGORIES = new Set(['See Bentley Perform', 'Student Performances', 'Studio Events']);
const DATE = /^\d{4}-\d{2}-\d{2}$/;

export function chicagoToday(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

export function parseCsv(input: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [], field = '', quoted = false;
  for (let i = 0; i < input.length; i++) {
    const c = input[i];
    if (c === '"') {
      if (quoted && input[i + 1] === '"') { field += '"'; i++; }
      else quoted = !quoted;
    } else if (c === ',' && !quoted) { row.push(field); field = ''; }
    else if ((c === '\n' || c === '\r') && !quoted) {
      if (c === '\r' && input[i + 1] === '\n') i++;
      row.push(field); if (row.some(Boolean)) rows.push(row); row = []; field = '';
    } else field += c;
  }
  if (quoted) throw new Error('Unclosed CSV field');
  row.push(field); if (row.some(Boolean)) rows.push(row);
  return rows;
}

function validDate(value: string): boolean {
  if (!DATE.test(value)) return false;
  const date = new Date(`${value}T12:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function safeHttpsUrl(value: string): string | undefined {
  if (!value) return undefined;
  try { const url = new URL(value); return url.protocol === 'https:' ? url.href : undefined; }
  catch { return undefined; }
}

export function normalizeEvents(csv: string, now = new Date()): StudioEvent[] {
  const [header = [], ...rows] = parseCsv(csv);
  const indexes = HEADERS.map(name => header.findIndex(cell => cell.trim().toLowerCase() === name.toLowerCase()));
  if (indexes.some(index => index < 0)) return [];
  const today = chicagoToday(now);
  const seen = new Set<string>();
  return rows.map(row => indexes.map(index => (row[index] || '').trim().slice(0, 2000)))
    .filter(r => /^(true|yes|1)$/i.test(r[1]) && r[0] && r[3] && validDate(r[4]) && (!r[5] || validDate(r[5])) && (!r[5] || r[5] >= r[4]) && (r[5] || r[4]) >= today)
    .filter(r => { if (seen.has(r[0])) return false; seen.add(r[0]); return true; })
    .map(r => ({
      id: r[0], category: CATEGORIES.has(r[2]) ? r[2] : 'Studio Events', title: r[3].slice(0, 160),
      startDate: r[4], endDate: r[5] || undefined, time: r[6] || undefined,
      venue: r[7] || undefined, location: r[8] || undefined, description: r[9] || undefined,
      imageUrl: safeHttpsUrl(r[10]), buttonText: r[11] || undefined, ticketUrl: safeHttpsUrl(r[12]),
    }))
    .sort((a, b) => a.startDate.localeCompare(b.startDate) || a.title.localeCompare(b.title));
}

let cached: { at: number; source: string; events: StudioEvent[] } | null = null;
const PUBLIC_CSV_URL = import.meta.env?.VITE_PUBLIC_EVENTS_CSV_URL?.trim();

export async function loadUpcomingEvents(sourceUrl = PUBLIC_CSV_URL): Promise<StudioEvent[]> {
  if (!sourceUrl) return [];
  if (cached?.source === sourceUrl && Date.now() - cached.at < 15 * 60_000) return cached.events.filter(event => (event.endDate || event.startDate) >= chicagoToday());
  try {
    const url = new URL(sourceUrl);
    if (url.protocol !== 'https:' || !['docs.google.com', 'drive.google.com'].includes(url.hostname)) return [];
    const response = await fetch(url.href, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) return [];
    const events = normalizeEvents(await response.text());
    cached = { at: Date.now(), source: sourceUrl, events };
    return events;
  } catch { return []; }
}
