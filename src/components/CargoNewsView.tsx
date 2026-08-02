import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Anchor,
  ArrowRight,
  ArrowUpRight,
  Clock3,
  ExternalLink,
  Globe2,
  Newspaper,
  PackageOpen,
  Plane,
  Radio,
  RefreshCw,
  Search,
  Ship,
  Truck,
  WifiOff,
  X,
} from 'lucide-react';
import cargoAirplane from '../assets/images/cargo_airplane.jpg';
import containerStorage from '../assets/images/container_storage.jpg';
import roadFreight from '../assets/images/ev_fleet_car.jpg';
import oceanCargo from '../assets/images/ocean_cargo_ship.jpg';
import {
  fetchShippingNews,
  NEWS_CATEGORIES,
  type NewsArticle,
  type NewsCategory,
  type NewsFeed,
} from '../lib/news';
import { PageId } from '../types';

interface CargoNewsViewProps {
  onPageChange?: (page: PageId) => void;
}

const PAGE_SIZE = 8;

const categoryImages: Record<NewsCategory, string> = {
  Sea: oceanCargo,
  Air: cargoAirplane,
  Ports: containerStorage,
  Road: roadFreight,
  Trade: containerStorage,
  Logistics: roadFreight,
};

const categoryIcons: Record<NewsCategory, typeof Ship> = {
  Sea: Ship,
  Air: Plane,
  Ports: Anchor,
  Road: Truck,
  Trade: Globe2,
  Logistics: PackageOpen,
};

const whyItMatters: Record<NewsCategory, string> = {
  Sea: 'This may affect sea routes, ship space, or delivery time. Check your booking before you make changes.',
  Air: 'This may affect flight space, airports, or air delivery time. Check your booking before you make changes.',
  Ports: 'This may affect port work, customs checks, or waiting time. Your own shipment may not be affected.',
  Road: 'This may affect trucks, local delivery, or road costs. Check your route before you make changes.',
  Trade: 'This may affect trade rules, customs, or shipping costs. Ask us if you are not sure what it means for you.',
  Logistics: 'This may affect the way goods move or what shipping may cost. Check your shipment before you act.',
};

function dateLabel(value: string) {
  const date = new Date(value);
  const seconds = Math.round((date.getTime() - Date.now()) / 1000);
  const absolute = Math.abs(seconds);
  if (absolute < 90) return 'Just now';
  const formatter = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  if (absolute < 3_600) return formatter.format(Math.round(seconds / 60), 'minute');
  if (absolute < 86_400) return formatter.format(Math.round(seconds / 3_600), 'hour');
  if (absolute < 604_800) return formatter.format(Math.round(seconds / 86_400), 'day');
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' }).format(date);
}

function fullDate(value: string) {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value));
}

function StoryImage({
  article,
  className = '',
  eager = false,
}: {
  article: NewsArticle;
  className?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const source = !failed && article.imageUrl ? article.imageUrl : categoryImages[article.category];

  useEffect(() => setFailed(false), [article.imageUrl]);

  return (
    <img
      src={source}
      alt=""
      className={`media-reveal h-full w-full object-cover ${className}`}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}

function LoadingNews() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8" role="status" aria-live="polite">
      <span className="sr-only">Loading fresh shipping news</span>
      <div className="grid animate-pulse gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(18rem,0.75fr)]">
        <div className="aspect-[4/3] rounded-3xl bg-bg-surface-muted sm:aspect-[16/9]" />
        <div className="space-y-3">
          {[0, 1, 2, 3].map((item) => <div key={item} className="h-24 rounded-2xl bg-bg-surface-muted" />)}
        </div>
      </div>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {[0, 1, 2, 3].map((item) => <div key={item} className="h-44 rounded-2xl bg-bg-surface-muted" />)}
      </div>
    </div>
  );
}

function ArticleReader({
  article,
  onClose,
}: {
  article: NewsArticle;
  onClose: () => void;
}) {
  const titleId = useId();
  const summaryId = useId();
  const panelRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKey);
      previousFocus?.focus();
    };
  }, [onClose]);

  const CategoryIcon = categoryIcons[article.category];
  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.section
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={summaryId}
        className="max-h-[94dvh] w-full max-w-4xl overflow-y-auto rounded-t-3xl border border-border-layout bg-bg-app shadow-2xl sm:rounded-3xl"
        initial={{ opacity: 0, y: 34, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.99 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-border-subtle bg-bg-app/95 px-4 py-3 backdrop-blur-xl sm:px-6">
          <div className="flex min-w-0 items-center gap-2 text-sm text-text-secondary">
            <Newspaper className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">BiGSAM News Reader</span>
          </div>
          <button ref={closeRef} type="button" className="icon-button" onClick={onClose} aria-label="Close story">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="media-frame aspect-[16/9] bg-bg-surface-muted sm:aspect-[21/9]">
          <StoryImage article={article} eager />
          <div className="media-shade absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
        </div>

        <article className="px-4 py-7 sm:px-8 sm:py-10 lg:px-12">
          <div className="flex flex-wrap items-center gap-2 text-sm text-text-secondary">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border-layout bg-bg-surface px-3 py-1.5 font-semibold text-text-primary">
              <CategoryIcon className="h-4 w-4" aria-hidden="true" /> {article.category}
            </span>
            <span>{article.source}</span>
            <span aria-hidden="true">•</span>
            <time dateTime={article.publishedAt}>{dateLabel(article.publishedAt)}</time>
          </div>

          <h2 id={titleId} className="mt-5 max-w-3xl font-display text-3xl font-bold leading-[1.08] tracking-[-0.035em] text-text-primary sm:text-4xl lg:text-5xl">
            {article.title}
          </h2>
          <p className="mt-4 text-sm text-text-tertiary">
            {article.author ? `By ${article.author} · ` : ''}{fullDate(article.publishedAt)}
          </p>

          <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1fr)_17rem]">
            <section className="rounded-2xl border border-border-subtle bg-bg-surface p-5 sm:p-7">
              <p className="section-label">Quick read</p>
              <p id={summaryId} className="mt-4 text-base leading-8 text-text-primary sm:text-lg">{article.summary}</p>
            </section>
            <aside className="rounded-2xl border border-border-subtle bg-bg-surface-muted p-5">
              <p className="section-label">Why it may matter</p>
              <p className="mt-3 text-sm leading-7 text-text-secondary">{whyItMatters[article.category]}</p>
            </aside>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-border-subtle pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-lg text-xs leading-5 text-text-tertiary">
              This is a short preview from {article.source}. The publisher owns the full report.
            </p>
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="button-secondary shrink-0"
            >
              Full report at {article.source}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </article>
      </motion.section>
    </motion.div>
  );
}

export const CargoNewsView = ({ onPageChange }: CargoNewsViewProps) => {
  const [feed, setFeed] = useState<NewsFeed | null>(null);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);
  const [category, setCategory] = useState<(typeof NEWS_CATEGORIES)[number]>('All');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setError('');
    fetchShippingNews(controller.signal)
      .then(setFeed)
      .catch((reason: unknown) => {
        if (controller.signal.aborted) return;
        setError(reason instanceof Error ? reason.message : 'Fresh news is not available right now.');
      });
    return () => controller.abort();
  }, [retryCount]);

  useEffect(() => setVisibleCount(PAGE_SIZE), [category, query]);

  const filtered = useMemo(() => {
    const cleanQuery = query.trim().toLocaleLowerCase();
    return (feed?.items ?? []).filter((article) => {
      const matchesCategory = category === 'All' || article.category === category;
      const matchesQuery = !cleanQuery ||
        `${article.title} ${article.summary} ${article.source}`.toLocaleLowerCase().includes(cleanQuery);
      return matchesCategory && matchesQuery;
    });
  }, [category, feed?.items, query]);

  const mainStories = useMemo(() => {
    if (!feed) return [];
    const picked: NewsArticle[] = [];
    const usedSources = new Set<string>();
    for (const article of feed.items) {
      if (!usedSources.has(article.source)) {
        picked.push(article);
        usedSources.add(article.source);
      }
    }
    for (const article of feed.items) {
      if (!picked.some((pickedArticle) => pickedArticle.id === article.id)) picked.push(article);
      if (picked.length >= 5) break;
    }
    return picked.slice(0, 5);
  }, [feed]);

  const lead = mainStories[0] ?? null;
  const topStories = mainStories.slice(1, 5);
  const latest = filtered.filter((article) => article.id !== lead?.id).slice(0, visibleCount);
  const sourceNames = Array.from(new Set((feed?.items ?? []).map((article) => article.source)));

  return (
    <div className="min-h-screen bg-bg-app text-text-primary">
      <section className="relative overflow-hidden border-b border-border-subtle bg-bg-surface">
        <div className="theme-grid absolute inset-0 opacity-[0.18]" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="flex max-w-4xl flex-col gap-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-border-layout bg-bg-app px-3 py-1.5 text-xs font-bold uppercase tracking-[0.11em] text-text-primary">
                <Radio className="h-3.5 w-3.5" aria-hidden="true" />
                News desk
              </span>
              {feed && (
                <span className="text-sm text-text-secondary">
                  {feed.isStale ? 'Showing a saved recent copy' : `Updated ${dateLabel(feed.updatedAt)}`}
                </span>
              )}
            </div>
            <div>
              <h1 className="page-title max-w-4xl font-display font-bold text-text-primary">
                Shipping news, all in one place.
              </h1>
              <p className="page-lead mt-5 text-text-secondary">
                Fresh updates on ships, planes, ports, road freight and trade. Open any story and read it here.
              </p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-text-secondary">
              <span className="inline-flex items-center gap-2">
                <Clock3 className="h-4 w-4" aria-hidden="true" /> New stories every 10 minutes
              </span>
              <span className="inline-flex items-center gap-2">
                <Globe2 className="h-4 w-4" aria-hidden="true" /> {feed?.sourceCount ?? 4} trusted sources
              </span>
              <span className="inline-flex items-center gap-2">
                <Newspaper className="h-4 w-4" aria-hidden="true" /> Simple, short previews
              </span>
            </div>
          </div>
        </div>
      </section>

      {!feed && !error && <LoadingNews />}

      {error && !feed && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-xl rounded-3xl border border-border-subtle bg-bg-surface p-7 text-center sm:p-10">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-bg-surface-muted">
              <WifiOff className="h-5 w-5 text-text-secondary" aria-hidden="true" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-bold text-text-primary">We could not load fresh news.</h2>
            <p className="mt-3 text-sm leading-7 text-text-secondary">{error} Please try again.</p>
            <button type="button" className="button-primary mt-6" onClick={() => setRetryCount((count) => count + 1)}>
              <RefreshCw className="h-4 w-4" aria-hidden="true" /> Try again
            </button>
          </div>
        </section>
      )}

      {feed && lead && (
        <>
          <section className="border-b border-border-subtle">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
              <div className="flex items-center gap-4 overflow-x-auto pb-1 no-scrollbar" aria-label="Latest headlines">
                <span className="sticky left-0 z-10 inline-flex shrink-0 items-center gap-2 rounded-full bg-btn-primary px-3 py-2 text-xs font-bold uppercase tracking-[0.1em] text-text-on-primary">
                  <Radio className="h-3.5 w-3.5" aria-hidden="true" /> Latest
                </span>
                {feed.items.slice(0, 5).map((article) => (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    className="shrink-0 border-l border-border-layout pl-4 text-left text-sm font-semibold text-text-secondary transition-colors hover:text-text-primary"
                  >
                    {article.title}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="section-label">Top news</p>
                <h2 className="mt-2 font-display text-2xl font-bold text-text-primary sm:text-3xl">Today’s main stories</h2>
              </div>
              <p className="hidden text-sm text-text-secondary sm:block">Tap a story to read it here</p>
            </div>

            <div className="grid gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(18rem,0.75fr)]">
              <motion.button
                type="button"
                onClick={() => setSelectedArticle(lead)}
                className="motion-card media-frame group relative min-h-[25rem] overflow-hidden rounded-3xl border border-border-subtle bg-bg-surface text-left sm:min-h-[32rem]"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
              >
                <StoryImage article={lead} eager />
                <div className="media-shade absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/5" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-8">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-white/75">
                    <span className="rounded-full border border-white/25 bg-black/35 px-3 py-1.5 text-white backdrop-blur-md">{lead.category}</span>
                    <span>{lead.source}</span><span aria-hidden="true">•</span>
                    <time dateTime={lead.publishedAt}>{dateLabel(lead.publishedAt)}</time>
                  </div>
                  <h3 className="mt-4 max-w-3xl font-display text-2xl font-bold leading-tight tracking-[-0.025em] text-white sm:text-4xl">
                    {lead.title}
                  </h3>
                  <p className="mt-3 line-clamp-2 max-w-2xl text-sm leading-6 text-white/75 sm:text-base">{lead.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold">
                    Read story <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </motion.button>

              <div className="overflow-hidden rounded-3xl border border-border-subtle bg-bg-surface">
                <div className="border-b border-border-subtle px-5 py-4">
                  <p className="font-display text-lg font-bold text-text-primary">Top stories</p>
                </div>
                <div className="divide-y divide-border-subtle">
                  {topStories.map((article, index) => (
                    <button
                      key={article.id}
                      type="button"
                      onClick={() => setSelectedArticle(article)}
                      className="group flex w-full gap-4 p-5 text-left transition-colors hover:bg-bg-surface-muted"
                    >
                      <span className="font-display text-2xl font-bold text-text-tertiary">{String(index + 1).padStart(2, '0')}</span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2 text-xs font-semibold text-text-secondary">
                          {article.category}<span aria-hidden="true">•</span>{dateLabel(article.publishedAt)}
                        </span>
                        <span className="mt-2 block font-display text-base font-bold leading-snug text-text-primary">{article.title}</span>
                        <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-text-secondary group-hover:text-text-primary">
                          Read here <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="border-y border-border-subtle bg-bg-surface">
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="section-label">News feed</p>
                  <h2 className="section-title mt-2 font-display font-bold text-text-primary">Latest news</h2>
                </div>
                <label className="field-shell w-full lg:max-w-sm">
                  <Search className="h-4 w-4 shrink-0 text-text-tertiary" aria-hidden="true" />
                  <span className="sr-only">Find a news story</span>
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    className="field-input"
                    placeholder="Find a story"
                    autoComplete="off"
                  />
                </label>
              </div>
              <div className="mt-6 flex gap-2 overflow-x-auto pb-2 no-scrollbar" aria-label="News categories">
                {NEWS_CATEGORIES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCategory(item)}
                    aria-pressed={category === item}
                    className={`min-h-11 shrink-0 rounded-xl border px-4 text-sm font-semibold transition-colors ${
                      category === item
                        ? 'border-btn-primary bg-btn-primary text-text-on-primary'
                        : 'border-border-layout bg-bg-app text-text-secondary hover:border-text-tertiary hover:text-text-primary'
                    }`}
                  >
                    {item === 'All' ? 'All news' : item}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_19rem]">
              <div>
                {latest.length > 0 ? (
                  <div className="divide-y divide-border-subtle border-y border-border-subtle">
                    {latest.map((article, index) => {
                      const CategoryIcon = categoryIcons[article.category];
                      return (
                        <motion.button
                          key={article.id}
                          type="button"
                          onClick={() => setSelectedArticle(article)}
                          className="group grid w-full gap-5 py-6 text-left sm:grid-cols-[11rem_minmax(0,1fr)] sm:py-7"
                          initial={{ opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: '-40px' }}
                          transition={{ duration: 0.34, delay: Math.min(index * 0.025, 0.18) }}
                        >
                          <span className="media-frame aspect-[16/10] overflow-hidden rounded-2xl bg-bg-surface-muted">
                            <StoryImage article={article} />
                          </span>
                          <span className="flex min-w-0 flex-col justify-center">
                            <span className="flex flex-wrap items-center gap-2 text-xs font-semibold text-text-secondary">
                              <span className="inline-flex items-center gap-1.5">
                                <CategoryIcon className="h-3.5 w-3.5" aria-hidden="true" /> {article.category}
                              </span>
                              <span aria-hidden="true">•</span>
                              <span>{article.source}</span>
                              <span aria-hidden="true">•</span>
                              <time dateTime={article.publishedAt}>{dateLabel(article.publishedAt)}</time>
                            </span>
                            <span className="mt-2 font-display text-xl font-bold leading-snug text-text-primary transition-colors sm:text-2xl">{article.title}</span>
                            <span className="mt-2 line-clamp-2 text-sm leading-6 text-text-secondary">{article.summary}</span>
                            <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-text-primary">
                              Read story <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                            </span>
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="rounded-3xl border border-border-subtle bg-bg-surface p-8 text-center">
                    <Search className="mx-auto h-6 w-6 text-text-tertiary" aria-hidden="true" />
                    <h3 className="mt-4 font-display text-xl font-bold text-text-primary">No story found.</h3>
                    <p className="mt-2 text-sm text-text-secondary">Try a different word or choose all news.</p>
                    <button
                      type="button"
                      className="button-secondary mt-5"
                      onClick={() => { setQuery(''); setCategory('All'); }}
                    >
                      Clear search
                    </button>
                  </div>
                )}

                {visibleCount < filtered.filter((article) => article.id !== lead.id).length && (
                  <button
                    type="button"
                    className="button-secondary mt-7 w-full"
                    onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                  >
                    Show more news <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
                <section className="rounded-3xl border border-border-subtle bg-bg-surface p-6">
                  <p className="section-label">News sources</p>
                  <div className="mt-4 space-y-3">
                    {sourceNames.map((source) => (
                      <div key={source} className="flex items-center gap-3 text-sm font-semibold text-text-primary">
                        <span className="h-2 w-2 rounded-full bg-text-primary" aria-hidden="true" />
                        {source}
                      </div>
                    ))}
                  </div>
                  <p className="mt-5 border-t border-border-subtle pt-5 text-xs leading-6 text-text-tertiary">
                    News belongs to each publisher. BiGSAM shows a short preview and a link to the full report.
                  </p>
                </section>

                <section className="rounded-3xl border border-border-subtle bg-bg-surface-muted p-6">
                  <p className="font-display text-xl font-bold text-text-primary">Does this affect your goods?</p>
                  <p className="mt-3 text-sm leading-7 text-text-secondary">Ask us before you change a booking or delivery plan.</p>
                  <button type="button" className="button-primary mt-5 w-full" onClick={() => onPageChange?.('support')}>
                    Get help <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </section>
              </aside>
            </div>
          </section>
        </>
      )}

      <AnimatePresence>
        {selectedArticle && (
          <ArticleReader article={selectedArticle} onClose={() => setSelectedArticle(null)} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default CargoNewsView;
