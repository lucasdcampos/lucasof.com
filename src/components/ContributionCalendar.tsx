import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react';
import type { ContributionDay, Contributions } from '../../api/contributions';
import { localeOf, useLang, type Lang } from '../hooks/useLang';
import { formatDate } from '../lib/posts';

const PROFILE = 'https://github.com/lucasdcampos';
const LEVELS = [0, 1, 2, 3, 4];
const WEEKS = 53;
/** A month label needs about this many columns to not touch the next one. */
const MIN_WEEKS_PER_LABEL = 3;
/** Half of the longest tooltip, in pixels. */
const TOOLTIP_HALF_WIDTH = 125;

const levelColor = (level: number) => ({ backgroundColor: `var(--contribution-${level})` });

function describe({ count, date }: ContributionDay, lang: Lang): string {
  const locale = localeOf(lang);
  const day = formatDate(date, { month: 'long', day: 'numeric', year: 'numeric' }, locale);
  const n = count.toLocaleString(locale);
  if (lang === 'pt') {
    if (count === 0) return `Nenhuma contribuição em ${day}`;
    return `${n} ${count === 1 ? 'contribuição' : 'contribuições'} em ${day}`;
  }
  if (count === 0) return `No contributions on ${day}`;
  return `${n} ${count === 1 ? 'contribution' : 'contributions'} on ${day}`;
}

/** The month that starts in each week, and the week (column) where it goes. */
function monthLabels(days: ContributionDay[], locale: string) {
  const starts: { week: number; name: string }[] = [];
  days.forEach(({ date }, index) => {
    if (index === 0 || date.endsWith('-01')) {
      starts.push({ week: Math.floor(index / 7), name: formatDate(date, { month: 'short' }, locale).replace('.', '') });
    }
  });
  const weeks = Math.ceil(days.length / 7);
  return starts.filter(
    ({ week }, i) => (starts[i + 1]?.week ?? weeks) - week >= MIN_WEEKS_PER_LABEL
  );
}

interface Tooltip {
  text: string;
  x: number;
  y: number;
}

export default function ContributionCalendar() {
  const [data, setData] = useState<Contributions | null>(null);
  const [failed, setFailed] = useState(false);
  const [tooltip, setTooltip] = useState<Tooltip | null>(null);
  const frame = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const { lang } = useLang();
  const pt = lang === 'pt';
  const locale = localeOf(lang);

  // Where the calendar doesn't fit (phones), start at the most recent days.
  useLayoutEffect(() => {
    if (scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth;
  }, [data]);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/contributions', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then(setData)
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, []);

  const showTooltip = (event: PointerEvent<HTMLDivElement>) => {
    const cell = event.target as HTMLElement;
    const day = data?.days[Number(cell.dataset.index ?? -1)];
    if (!day || !frame.current) return setTooltip(null);

    // Centered on the square, but never past the sides of the calendar.
    const outer = frame.current.getBoundingClientRect();
    const square = cell.getBoundingClientRect();
    const center = square.left + square.width / 2 - outer.left;
    setTooltip({
      text: describe(day, lang),
      x: Math.min(Math.max(center, TOOLTIP_HALF_WIDTH), outer.width - TOOLTIP_HALF_WIDTH),
      y: square.top - outer.top,
    });
  };

  const weeks = data ? Math.ceil(data.days.length / 7) : WEEKS;
  const columns = { gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` };

  return (
    <section className="mt-16">
      <div className="mb-5 flex items-baseline justify-between gap-6 border-b border-line pb-2">
        <h2 className="text-lg font-semibold">
          {pt
            ? data
              ? `${data.total.toLocaleString(locale)} contribuições no último ano`
              : 'Contribuições no último ano'
            : data
              ? `${data.total.toLocaleString(locale)} contributions in the last year`
              : 'Contributions in the last year'}
        </h2>
        <a href={PROFILE} target="_blank" rel="noopener noreferrer" className="link shrink-0 text-sm">
          {pt ? 'Perfil no GitHub' : 'GitHub profile'}
        </a>
      </div>

      {failed ? (
        <p className="text-muted">
          {pt
            ? 'Não foi possível carregar o calendário agora. Você pode vê-lo no meu perfil do GitHub.'
            : 'The calendar could not be loaded right now. You can see it on my GitHub profile.'}
        </p>
      ) : (
        <>
          <div ref={frame} className="relative">
            <div ref={scroller} className="overflow-x-auto" onScroll={() => setTooltip(null)}>
              <div className="min-w-[42rem] pb-1">
                <div aria-hidden="true" className="grid h-5 text-xs text-muted" style={columns}>
                  {data &&
                    monthLabels(data.days, locale).map(({ week, name }) => (
                      <span
                        key={week}
                        className="w-0 whitespace-nowrap"
                        style={{ gridColumnStart: week + 1, gridRowStart: 1 }}
                      >
                        {name}
                      </span>
                    ))}
                </div>

                <div
                  role="img"
                  aria-label={
                    pt
                      ? data
                        ? `Calendário das minhas contribuições no GitHub: ${data.total.toLocaleString(locale)} no último ano`
                        : 'Carregando minhas contribuições no GitHub'
                      : data
                        ? `Calendar of my GitHub contributions: ${data.total.toLocaleString(locale)} in the last year`
                        : 'Loading my GitHub contributions'
                  }
                  className="grid grid-flow-col grid-rows-7 gap-[3px]"
                  style={columns}
                  // Down as well as over, so a tap shows the tooltip too.
                  onPointerOver={showTooltip}
                  onPointerDown={showTooltip}
                  onPointerLeave={event => {
                    // A finger "leaves" as soon as it lifts; keep what it just opened.
                    if (event.pointerType === 'mouse') setTooltip(null);
                  }}
                >
                  {data
                    ? data.days.map(({ date, level }, index) => (
                        <span
                          key={date}
                          data-index={index}
                          className="aspect-square rounded-xs"
                          style={levelColor(level)}
                        />
                      ))
                    : // Same size as the calendar, so the page doesn't jump when it loads.
                      Array.from({ length: WEEKS * 7 }, (_, index) => (
                        <span key={index} className="aspect-square rounded-xs" style={levelColor(0)} />
                      ))}
                </div>
              </div>
            </div>

            {tooltip && (
              <span
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-full rounded-sm bg-fg px-2 py-1 text-xs whitespace-nowrap text-bg"
                style={{ left: tooltip.x, top: tooltip.y - 6 }}
              >
                {tooltip.text}
              </span>
            )}
          </div>

          <div aria-hidden="true" className="mt-3 flex items-center justify-end gap-[3px] text-xs text-muted">
            <span className="mr-1">{pt ? 'Menos' : 'Less'}</span>
            {LEVELS.map(level => (
              <span key={level} className="size-2.5 rounded-xs" style={levelColor(level)} />
            ))}
            <span className="ml-1">{pt ? 'Mais' : 'More'}</span>
          </div>
        </>
      )}
    </section>
  );
}
