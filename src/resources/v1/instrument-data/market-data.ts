// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as Shared from '../../shared';
import * as OrdersAPI from '../orders';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';

/**
 * Retrieve instrument analytics, market data, news, and related reference data.
 */
export class MarketData extends APIResource {
  /**
   * **Deprecated**: use `GET /market-data/snapshot` instead, which now reports the
   * same open/high/low/volume/open-interest fields under `session` and top-level
   * `open_interest`.
   *
   * Returns the most recent open, high, low, volume (OHLV) and current price for the
   * requested instruments.
   *
   * Response contract: every request returns one row per **unique** resolved
   * `instrument_id`, in first-seen request order. Resolvable ids with no available
   * data come back with `symbol` populated but market-data fields `null`. Ids that
   * fail to resolve are omitted from `data` and reported in `error` instead (see the
   * 207/404 responses below).
   *
   * @deprecated
   */
  getDailySummaries(
    query: MarketDataGetDailySummariesParams,
    options?: RequestOptions,
  ): APIPromise<MarketDataGetDailySummariesResponse> {
    return this._client.get('/v1/market-data/daily-summary', { query, ...options });
  }

  /**
   * Get market data snapshots for one or more securities.
   *
   * Targeting modes are mutually exclusive: `instrument_ids` (1-100 ids), or
   * `underlying_instrument_id` + `expiry` together, which resolves the underlier's
   * option chain for that expiry and returns a snapshot for every contract in it
   * (uncapped).
   *
   * @example
   * ```ts
   * const response =
   *   await client.v1.instrumentData.marketData.getSnapshots();
   * ```
   */
  getSnapshots(
    query: MarketDataGetSnapshotsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<MarketDataGetSnapshotsResponse> {
    return this._client.get('/v1/market-data/snapshot', { query, ...options });
  }
}

/**
 * Daily aggregate (OHLV) summary for a single instrument.
 *
 * Returned by `GET /market-data/daily-summary`. Every field except `instrument_id`
 * and `not_applicable` is `Option`:
 *
 * - Unresolvable `instrument_id` → all other fields `None` (including `symbol`).
 * - Resolvable `instrument_id` with no realtime cache entry → `symbol` populated,
 *   OHLV/`trade_date`/`open_interest` `None`.
 * - `trade_date` is the session of the newest of the open, high and low values
 *   (today during trading hours, the last trading date during weekends/holidays,
 *   the prior session before the session's first trade).
 * - `open_interest` is populated for options only; `None` for equities and
 *   indices.
 * - `not_applicable` is a non-optional `bool`, always serialized: `true` for
 *   instrument types with no daily summary by definition (e.g. an index, whose
 *   OHLV/`trade_date` are `None`), `false` otherwise.
 */
export interface DailySummary {
  /**
   * Unique instrument identifier. Always populated; echoes the request ID.
   */
  instrument_id: string;

  /**
   * Session high. When a null/undefined value is observed, it indicates that there
   * is no available data.
   */
  high?: string | null;

  /**
   * Session low. When a null/undefined value is observed, it indicates that there is
   * no available data.
   */
  low?: string | null;

  /**
   * `true` when the instrument type has no daily summary by definition (e.g. an
   * index). Distinguishes an intentional N/A from OHLV that is merely not loaded
   * yet. `false` for instruments that can have a summary.
   */
  not_applicable?: boolean;

  /**
   * Opening price for the session. For US equities, this is the listing exchange's
   * official opening print. It is absent after the session's first trade until that
   * print arrives. When a null/undefined value is observed, it indicates that there
   * is no available data.
   */
  open?: string | null;

  /**
   * Open interest (outstanding contracts). Populated for options only; `None` for
   * equities and indices. When a null/undefined value is observed, it indicates that
   * there is no available data.
   */
  open_interest?: number | null;

  /**
   * Display symbol for the security. `None` for unresolvable IDs. When a
   * null/undefined value is observed, it indicates that there is no available data.
   */
  symbol?: string | null;

  /**
   * Session date the OHLV represents, US/Eastern. When a null/undefined value is
   * observed, it indicates that there is no available data.
   */
  trade_date?: string | null;

  /**
   * Session cumulative trading volume. When a null/undefined value is observed, it
   * indicates that there is no available data.
   */
  volume?: number | null;
}

export type DailySummaryList = Array<DailySummary>;

/**
 * Market data snapshot for a single security.
 */
export interface MarketDataSnapshot {
  /**
   * Unique instrument identifier.
   */
  instrument_id: string;

  /**
   * Session-level pricing and OHLV metrics. Always present; each inner field is
   * independently nullable.
   */
  session: SnapshotSession;

  /**
   * Whether the SEC Rule 201 short-sale price test is currently restricting short
   * sales in this security, from the trading-status feed.
   *
   * `true` restricts non-exempt short sales at or below the national best bid.
   * `null` means we have no answer, either because no trading status has been seen
   * for this security yet or because Rule 201 does not cover this security type. A
   * `null` is not a statement that short selling is unrestricted, and must not be
   * treated as clear to short.
   *
   * This is the current market condition, not a statement about whether Clear Street
   * will reject your order. It is also distinct from `is_short_prohibited` on the
   * instrument endpoints, which is a standing property of the security rather than a
   * live circuit breaker. When a null/undefined value is observed, it indicates that
   * there is no available data.
   */
  short_sale_restricted: boolean | null;

  /**
   * Display symbol for the security.
   */
  symbol: string;

  /**
   * Cumulative traded volume reported on the most recent trade, in shares for
   * equities or contracts for options. Reflects the current session, except for
   * instruments that report their total traded over their life. Absent when no trade
   * is available. When a null/undefined value is observed, it indicates that there
   * is no available data.
   */
  cumulative_volume?: number | null;

  /**
   * Theoretical price and Greeks for option instruments. `None` for equities, and
   * for options whose Greeks have not yet been observed When a null/undefined value
   * is observed, it indicates that there is no available data.
   */
  greeks?: SnapshotGreeks | null;

  /**
   * Indicative price for a new issue, in USD. Present only while the instrument is a
   * new issue with no quote, trade or previous close. When a null/undefined value is
   * observed, it indicates that there is no available data.
   */
  indicative_price?: string | null;

  /**
   * Most recent quote if available. When a null/undefined value is observed, it
   * indicates that there is no available data.
   */
  last_quote?: SnapshotQuote | null;

  /**
   * Most recent last-sale-eligible trade if available. Omitted when the most recent
   * known print is ineligible (e.g. an odd lot or an out-of-sequence report) rather
   * than showing that print's price. When a null/undefined value is observed, it
   * indicates that there is no available data.
   */
  last_trade?: SnapshotLastTrade | null;

  /**
   * Security name if available. When a null/undefined value is observed, it
   * indicates that there is no available data.
   */
  name?: string | null;

  /**
   * Open interest (outstanding contracts) as of the most recent OPRA Refresh.
   * Populated for options only; absent for equities and indices. When a
   * null/undefined value is observed, it indicates that there is no available data.
   */
  open_interest?: number | null;
}

export type MarketDataSnapshotList = Array<MarketDataSnapshot>;

/**
 * Theoretical price and Greeks for an options snapshot. All values are **per
 * share**; no contract multiplier is applied.
 */
export interface SnapshotGreeks {
  /**
   * Delta: ∂V/∂S, range \[-1, 1\].
   */
  delta: string;

  /**
   * Gamma: ∂²V/∂S².
   */
  gamma: string;

  /**
   * Implied volatility. Temporarily withheld: always `0`. Do not use this value; it
   * is not a market implied volatility.
   */
  iv: string;

  /**
   * Rho per 1.0 rate point.
   */
  rho: string;

  /**
   * Theoretical option price in USD per share.
   */
  theo_price: string;

  /**
   * Theta per trading day.
   */
  theta: string;

  /**
   * Timestamp when the Greeks were calculated.
   */
  timestamp: string;

  /**
   * Vega per 1.0 vol point.
   */
  vega: string;
}

/**
 * Last-trade fields for a market data snapshot.
 *
 * For index instruments this carries the current index _level_ — a computed value,
 * not a trade: `price` is the level and `size` is always `0` (no contract changes
 * hands).
 */
export interface SnapshotLastTrade {
  /**
   * Most recent last-sale eligible trade price. For index instruments, the current
   * index level.
   */
  price: string;

  /**
   * Share quantity of the most recent last-sale eligible trade. Always `0` for index
   * instruments, whose level is computed rather than traded.
   */
  size: number;

  /**
   * Exchange timestamp of the most recent last-sale eligible trade. For index
   * instruments, the time the index level was computed. Absent when the trade
   * carries no timestamp. When a null/undefined value is observed, it indicates that
   * there is no available data.
   */
  timestamp?: string | null;

  /**
   * ISO 10383 Market Identifier Code (MIC) of the venue where the most recent
   * last-sale eligible trade took place. Absent when the trade carries no venue;
   * index levels are computed rather than traded and have no venue. When a
   * null/undefined value is observed, it indicates that there is no available data.
   */
  venue?: string | null;
}

/**
 * L1 quote fields for a market data snapshot.
 */
export interface SnapshotQuote {
  /**
   * Current best ask. Absent when no ask is available (one-sided quote). When a
   * null/undefined value is observed, it indicates that there is no available data.
   */
  ask?: string | null;

  /**
   * Size at the best ask, in shares. When a null/undefined value is observed, it
   * indicates that there is no available data.
   */
  ask_size?: number | null;

  /**
   * Exchange timestamp of the best ask. Absent when the ask side carries no
   * timestamp. When a null/undefined value is observed, it indicates that there is
   * no available data.
   */
  ask_timestamp?: string | null;

  /**
   * ISO 10383 Market Identifier Code (MIC) of the venue currently holding the
   * national best offer (NBBO). Absent when the ask side carries no venue. When a
   * null/undefined value is observed, it indicates that there is no available data.
   */
  ask_venue?: string | null;

  /**
   * Current best bid. Absent when no bid is available (one-sided quote). When a
   * null/undefined value is observed, it indicates that there is no available data.
   */
  bid?: string | null;

  /**
   * Size at the best bid, in shares. When a null/undefined value is observed, it
   * indicates that there is no available data.
   */
  bid_size?: number | null;

  /**
   * Exchange timestamp of the best bid. Absent when the bid side carries no
   * timestamp. When a null/undefined value is observed, it indicates that there is
   * no available data.
   */
  bid_timestamp?: string | null;

  /**
   * ISO 10383 Market Identifier Code (MIC) of the venue currently holding the
   * national best bid (NBBO). Absent when the bid side carries no venue. When a
   * null/undefined value is observed, it indicates that there is no available data.
   */
  bid_venue?: string | null;

  /**
   * Midpoint of bid and ask. Absent when either side is missing. When a
   * null/undefined value is observed, it indicates that there is no available data.
   */
  midpoint?: string | null;
}

/**
 * Session-level pricing and OHLV metrics for a market data snapshot. Always
 * present on the snapshot row; every field here is independently nullable except
 * `ohlv_applicable`.
 */
export interface SnapshotSession {
  /**
   * `false` only for instrument types with no OHLV by definition (e.g. an index
   * instrument, whose price is a computed level rather than a traded security) --
   * `open`/`high`/`low`/`ohlv_date`/`cumulative_volume` are then always absent.
   * `true` otherwise, even when those fields simply haven't loaded yet. Always
   * serialized.
   */
  ohlv_applicable: boolean;

  /**
   * Absolute change from previous close to the most recent last-sale-eligible trade.
   * Absent when either side of the computation is unavailable. When a null/undefined
   * value is observed, it indicates that there is no available data.
   */
  change?: string | null;

  /**
   * Percent change from previous close to the most recent last-sale-eligible trade.
   * Absent under the same conditions as `change`. When a null/undefined value is
   * observed, it indicates that there is no available data.
   */
  change_percent?: string | null;

  /**
   * Cumulative traded volume for the current session, in shares for equities or
   * contracts for options. Always reflects the current session, even when
   * `ohlv_date` trails it. Absent when `ohlv_applicable` is `false`, or when no
   * trade is available. When a null/undefined value is observed, it indicates that
   * there is no available data.
   */
  cumulative_volume?: number | null;

  /**
   * Session high. When a null/undefined value is observed, it indicates that there
   * is no available data.
   */
  high?: string | null;

  /**
   * Session low. When a null/undefined value is observed, it indicates that there is
   * no available data.
   */
  low?: string | null;

  /**
   * Session date of the newest of the open, high and low values, US/Eastern. Before
   * the session's first trade, it is the prior session's date. When a null/undefined
   * value is observed, it indicates that there is no available data.
   */
  ohlv_date?: string | null;

  /**
   * Session opening price. For US equities, this is the listing exchange's official
   * opening print. It is absent after the session's first trade until that print
   * arrives. Before the session's first trade, it is the prior session's open.
   * Absent when `ohlv_applicable` is `false`, or when the bar has not loaded yet.
   * When a null/undefined value is observed, it indicates that there is no available
   * data.
   */
  open?: string | null;

  /**
   * Previous session close price. Corporate-action-adjusted (stock dividends, cash
   * dividends, and forward/reverse splits) when an adjustment exists for the close
   * date; the raw close otherwise. An adjustment can carry the price beyond 2
   * decimal places. Absent when no previous close is on record (e.g. an instrument's
   * first session). When a null/undefined value is observed, it indicates that there
   * is no available data.
   */
  previous_close?: string | null;

  /**
   * Unadjusted (raw) previous session close. Present only when a corporate-action
   * adjustment exists for the previous close date; when no adjustment exists,
   * `previous_close` is the raw close and this field is omitted. When a
   * null/undefined value is observed, it indicates that there is no available data.
   */
  previous_close_unadjusted?: string | null;
}

export interface MarketDataGetDailySummariesResponse extends Shared.BaseResponse {
  data: DailySummaryList;
}

export interface MarketDataGetSnapshotsResponse extends Shared.BaseResponse {
  data: MarketDataSnapshotList;
}

export interface MarketDataGetDailySummariesParams {
  /**
   * Comma-separated instrument identifiers (required, 1..=100)
   */
  instrument_ids: string;
}

export interface MarketDataGetSnapshotsParams {
  /**
   * > **Alpha** — this parameter is experimental and may change or be removed at any
   * > time.
   *
   * Comma-separated event tickers. Returns a snapshot for every market in those
   * events, in any status, with no cap on the number of markets. Accepts 1 to 100
   * codes; unknown codes are ignored. Mutually exclusive with `instrument_ids` and
   * with `underlying_instrument_id` and `expiry`.
   */
  event_codes?: Array<string>;

  /**
   * Filter the option chain to contracts expiring on this date (YYYY-MM-DD). Must be
   * provided together with `underlying_instrument_id`.
   */
  expiry?: string;

  /**
   * Comma-separated instrument IDs (UUID) or symbols (equity tickers or OSI option
   * symbols). Accepts 1 to 100 IDs; duplicate resolved ids collapse to a single row.
   * Required unless `underlying_instrument_id` and `expiry` are provided; mutually
   * exclusive with that pair.
   */
  instrument_ids?: Array<OrdersAPI.InstrumentIDOrSymbol>;

  /**
   * Instrument identifier or symbol of the underlying equity/index for an option
   * chain. Must be provided together with `expiry`; mutually exclusive with
   * `instrument_ids`.
   */
  underlying_instrument_id?: string;
}

export declare namespace MarketData {
  export {
    type DailySummary as DailySummary,
    type DailySummaryList as DailySummaryList,
    type MarketDataSnapshot as MarketDataSnapshot,
    type MarketDataSnapshotList as MarketDataSnapshotList,
    type SnapshotGreeks as SnapshotGreeks,
    type SnapshotLastTrade as SnapshotLastTrade,
    type SnapshotQuote as SnapshotQuote,
    type SnapshotSession as SnapshotSession,
    type MarketDataGetDailySummariesResponse as MarketDataGetDailySummariesResponse,
    type MarketDataGetSnapshotsResponse as MarketDataGetSnapshotsResponse,
    type MarketDataGetDailySummariesParams as MarketDataGetDailySummariesParams,
    type MarketDataGetSnapshotsParams as MarketDataGetSnapshotsParams,
  };
}
