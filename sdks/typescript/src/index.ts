export interface ClientOptions {
  /** Base API URL (defaults to https://irrigatingintelligence.com). */
  baseUrl?: string;
  /** Default request timeout in milliseconds (defaults to 20000). */
  timeoutMs?: number;
  /** Optional custom fetch implementation. */
  fetchImpl?: typeof fetch;
}

export class IrrigatingApiError extends Error {
  readonly status: number;
  readonly body: unknown;

  constructor(message: string, status: number, body: unknown) {
    super(message);
    this.name = 'IrrigatingApiError';
    this.status = status;
    this.body = body;
  }
}

export type QueryValue = string | number | boolean | undefined | null;
export type QueryRecord = Record<string, QueryValue>;

export interface AuKybParams extends QueryRecord {
  abn?: string;
  q?: string;
  includeTenders?: boolean;
}

export interface AbnParams extends QueryRecord {
  abn?: string;
  q?: string;
  query?: string;
  limit?: number;
  activeOnly?: boolean;
  state?: string;
}

export interface TendersParams extends QueryRecord {
  keyword?: string;
  q?: string;
  source?: 'all' | 'austender' | 'grants';
  agency?: string;
  limit?: number;
}

export interface AuHolidaysParams extends QueryRecord {
  state?: string;
  year?: number;
  from?: string;
  to?: string;
  addBusinessDays?: number;
}

export interface SecFormDParams extends QueryRecord {
  q?: string;
  state?: string;
  days?: number;
  limit?: number;
  operatingOnly?: boolean;
  excludeAmendments?: boolean;
}

export interface SecSignalsParams extends QueryRecord {
  signalType?: 'all' | '8-k' | 'ipo' | 'insider';
  q?: string;
  state?: string;
  days?: number;
  limit?: number;
}

export interface FdaSignalsParams extends QueryRecord {
  type?: '510k' | 'recalls';
  q?: string;
  state?: string;
  productCode?: string;
  days?: number;
  limit?: number;
}

export interface EnrichParams extends QueryRecord {
  url: string;
  maxPages?: number;
  icp?: string;
  requiredTech?: string;
}

export interface DomainIntelParams extends QueryRecord {
  domain?: string;
  email?: string;
}

export interface JobsParams extends QueryRecord {
  url?: string;
  ats?: 'greenhouse' | 'lever' | 'ashby';
  slug?: string;
  keyword?: string;
  location?: string;
  remoteOnly?: boolean;
  limit?: number;
}

export interface AppStoreReviewsParams extends QueryRecord {
  appId?: string;
  search?: string;
  country?: string;
  limit?: number;
  minRating?: number;
  maxRating?: number;
}

export interface MarkdownParams extends QueryRecord {
  url: string;
  chunkSize?: number;
  overlap?: number;
}

export interface AiReadinessParams extends QueryRecord {
  url?: string;
  domain?: string;
}

export interface SeoMetaParams extends QueryRecord {
  url: string;
}

export interface RssToJsonParams extends QueryRecord {
  url: string;
  limit?: number;
  keyword?: string;
}

/**
 * Official zero-dependency client for all 15 Irrigating Intelligence APIs.
 */
export class IrrigatingClient {
  private readonly apiKey: string;
  private readonly baseUrl: string;
  private readonly timeoutMs: number;
  private readonly fetchImpl: typeof fetch;

  constructor(apiKey: string, options: ClientOptions = {}) {
    if (!apiKey || !apiKey.trim()) {
      throw new Error('IrrigatingClient requires a non-empty API key.');
    }
    this.apiKey = apiKey.trim();
    this.baseUrl = (options.baseUrl || 'https://irrigatingintelligence.com').replace(/\/+$/, '');
    this.timeoutMs = options.timeoutMs ?? 20_000;
    this.fetchImpl = options.fetchImpl ?? fetch;
  }

  private async request<T = Record<string, unknown>>(
    method: 'GET' | 'POST',
    path: string,
    query?: QueryRecord,
    body?: Record<string, unknown>,
    skipAuth = false
  ): Promise<T> {
    const url = new URL(`${this.baseUrl}${path}`);
    if (query) {
      for (const [k, v] of Object.entries(query)) {
        if (v !== undefined && v !== null && String(v) !== '') {
          url.searchParams.set(k, String(v));
        }
      }
    }

    const headers: Record<string, string> = { Accept: 'application/json' };
    if (!skipAuth) {
      headers['X-API-Key'] = this.apiKey;
    }
    if (body !== undefined) {
      headers['Content-Type'] = 'application/json';
    }

    const res = await this.fetchImpl(url.toString(), {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(this.timeoutMs),
    });

    const text = await res.text();
    let parsed: unknown = null;
    try {
      parsed = text ? JSON.parse(text) : {};
    } catch {
      parsed = { raw: text };
    }

    if (!res.ok) {
      const msg =
        parsed && typeof parsed === 'object' && 'error' in parsed
          ? String((parsed as { error?: unknown }).error)
          : `Request failed with HTTP ${res.status}`;
      throw new IrrigatingApiError(msg, res.status, parsed);
    }

    return parsed as T;
  }

  auKyb<T = Record<string, unknown>>(params: AuKybParams): Promise<T> {
    return this.request<T>('GET', '/api/au-kyb', params);
  }

  abn<T = Record<string, unknown>>(params: AbnParams): Promise<T> {
    return this.request<T>('GET', '/api/abn', params);
  }

  tenders<T = Record<string, unknown>>(params: TendersParams): Promise<T> {
    return this.request<T>('GET', '/api/tenders', params);
  }

  auHolidays<T = Record<string, unknown>>(params: AuHolidaysParams = {}): Promise<T> {
    return this.request<T>('GET', '/api/au-holidays', params);
  }

  secFormD<T = Record<string, unknown>>(params: SecFormDParams = {}): Promise<T> {
    return this.request<T>('GET', '/api/sec-form-d', params);
  }

  secSignals<T = Record<string, unknown>>(params: SecSignalsParams = {}): Promise<T> {
    return this.request<T>('GET', '/api/sec-signals', params);
  }

  fdaSignals<T = Record<string, unknown>>(params: FdaSignalsParams = {}): Promise<T> {
    return this.request<T>('GET', '/api/fda-signals', params);
  }

  enrich<T = Record<string, unknown>>(params: EnrichParams): Promise<T> {
    return this.request<T>('GET', '/api/enrich', params);
  }

  domainIntel<T = Record<string, unknown>>(params: DomainIntelParams): Promise<T> {
    return this.request<T>('GET', '/api/domain-intel', params);
  }

  jobs<T = Record<string, unknown>>(params: JobsParams): Promise<T> {
    return this.request<T>('GET', '/api/jobs', params);
  }

  appstoreReviews<T = Record<string, unknown>>(params: AppStoreReviewsParams): Promise<T> {
    return this.request<T>('GET', '/api/appstore-reviews', params);
  }

  markdown<T = Record<string, unknown>>(params: MarkdownParams): Promise<T> {
    return this.request<T>('GET', '/api/markdown', params);
  }

  aiReadiness<T = Record<string, unknown>>(params: AiReadinessParams): Promise<T> {
    return this.request<T>('GET', '/api/ai-readiness', params);
  }

  seoMeta<T = Record<string, unknown>>(params: SeoMetaParams): Promise<T> {
    return this.request<T>('GET', '/api/seo-meta', params);
  }

  rssToJson<T = Record<string, unknown>>(params: RssToJsonParams): Promise<T> {
    return this.request<T>('GET', '/api/rss-to-json', params);
  }

  portalOverview<T = Record<string, unknown>>(): Promise<T> {
    return this.request<T>('POST', '/api/portal', undefined, { action: 'overview' });
  }

  status<T = Record<string, unknown>>(): Promise<T> {
    return this.request<T>('GET', '/api/status', undefined, undefined, true);
  }
}
