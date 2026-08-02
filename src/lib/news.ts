export const NEWS_CATEGORIES = ['All', 'Sea', 'Air', 'Ports', 'Road', 'Trade', 'Logistics'] as const;
export type NewsCategory = Exclude<(typeof NEWS_CATEGORIES)[number], 'All'>;

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  url: string;
  imageUrl: string | null;
  source: string;
  author: string | null;
  category: NewsCategory;
  publishedAt: string;
}

export interface NewsFeed {
  items: NewsArticle[];
  updatedAt: string;
  isStale: boolean;
  sourceCount: number;
}

const articleHosts = ['freightwaves.com', 'theloadstar.com', 'aircargonews.net', 'hellenicshippingnews.com'];
const categories = new Set<string>(NEWS_CATEGORIES.slice(1));

const isObject = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === 'object' && !Array.isArray(value);

const isAllowedHttpsUrl = (value: unknown) => {
  if (typeof value !== 'string') return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password &&
      articleHosts.some((host) => url.hostname === host || url.hostname.endsWith(`.${host}`));
  } catch {
    return false;
  }
};

const parseArticle = (value: unknown): NewsArticle | null => {
  if (!isObject(value) ||
      typeof value.id !== 'string' ||
      typeof value.title !== 'string' ||
      typeof value.summary !== 'string' ||
      typeof value.source !== 'string' ||
      typeof value.publishedAt !== 'string' ||
      !isAllowedHttpsUrl(value.url) ||
      !categories.has(String(value.category)) ||
      Number.isNaN(Date.parse(value.publishedAt))) {
    return null;
  }

  return {
    id: value.id.slice(0, 80),
    title: value.title.slice(0, 180),
    summary: value.summary.slice(0, 500),
    url: value.url as string,
    imageUrl: isAllowedHttpsUrl(value.imageUrl) ? value.imageUrl as string : null,
    source: value.source.slice(0, 80),
    author: typeof value.author === 'string' ? value.author.slice(0, 80) : null,
    category: value.category as NewsCategory,
    publishedAt: value.publishedAt,
  };
};

export async function fetchShippingNews(signal?: AbortSignal): Promise<NewsFeed> {
  const response = await fetch(`${apiBaseUrl}/api/news?limit=48`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      'X-BiGSAM-App-Environment': appEnvironment,
    },
    signal: apiSignal(signal),
  });
  if (!response.ok) throw new Error('Fresh news is not available right now.');

  const payload: unknown = await response.json();
  if (!isObject(payload) || !Array.isArray(payload.items) ||
      typeof payload.updatedAt !== 'string' ||
      typeof payload.isStale !== 'boolean' ||
      typeof payload.sourceCount !== 'number') {
    throw new Error('The news service sent an invalid response.');
  }

  const items = payload.items.map(parseArticle).filter((item): item is NewsArticle => item !== null);
  if (items.length === 0) throw new Error('No fresh stories were found.');

  return {
    items,
    updatedAt: payload.updatedAt,
    isStale: payload.isStale,
    sourceCount: Math.max(1, Math.min(10, Math.round(payload.sourceCount))),
  };
}
import { apiBaseUrl, apiSignal, appEnvironment } from './api-environment';
