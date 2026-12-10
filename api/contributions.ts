// Serves the GitHub contribution calendar as JSON at /api/contributions.
//
// GitHub has no public API for it without a token, and browsers can't read this
// page from another site, so it is fetched and parsed here. On Vercel this file
// is a serverless function; vite.config.ts serves it in dev and preview.

const CALENDAR_URL = 'https://github.com/users/lucasdcampos/contributions';

export interface ContributionDay {
  /** YYYY-MM-DD */
  date: string;
  count: number;
  /** From 0 (none) to 4 (most), as GitHub colors it. */
  level: number;
}

export interface Contributions {
  total: number;
  /** Oldest first. Starts on a Sunday. */
  days: ContributionDay[];
}

const toNumber = (text: string) => Number(text.replaceAll(',', ''));

export function parseCalendar(html: string): Contributions {
  const total = html.match(/([\d,]+)\s+contributions?\s+in the last year/);

  // Each day is a cell, and its count is only in the text of the cell's tooltip.
  const counts = new Map<string, number>();
  for (const [, id, text] of html.matchAll(/<tool-tip[^>]*\sfor="([^"]+)"[^>]*>([^<]*)</g)) {
    counts.set(id, toNumber(text.match(/^\s*([\d,]+) contribution/)?.[1] ?? '0'));
  }

  const days: ContributionDay[] = [];
  for (const [cell] of html.matchAll(/<td[^>]*\sdata-date="[^>]*>/g)) {
    const attribute = (name: string) => cell.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1] ?? '';
    days.push({
      date: attribute('data-date'),
      count: counts.get(attribute('id')) ?? 0,
      level: Number(attribute('data-level')),
    });
  }

  if (!total || days.length === 0) throw new Error('Unexpected contribution calendar markup');

  days.sort((a, b) => a.date.localeCompare(b.date));
  return { total: toNumber(total[1]), days };
}

export async function GET(): Promise<Response> {
  try {
    const response = await fetch(CALENDAR_URL, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`);

    return Response.json(parseCalendar(await response.text()), {
      // The CDN asks GitHub at most once an hour, and keeps serving the last answer meanwhile.
      headers: { 'Cache-Control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400' },
    });
  } catch (error) {
    console.error('Could not load the contribution calendar:', error);
    return Response.json({ error: 'Could not load contributions' }, { status: 502 });
  }
}
