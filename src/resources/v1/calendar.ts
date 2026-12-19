// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

/**
 * Access clocks and financial calendars for market sessions and events.
 */
export class Calendar extends APIResource {
  /**
   * Returns the current server time in UTC.
   *
   * @example
   * ```ts
   * const response = await client.v1.calendar.getClock();
   * ```
   */
  getClock(options?: RequestOptions): APIPromise<CalendarGetClockResponse> {
    return this._client.get('/v1/clock', options);
  }

  /**
   * Retrieves macroeconomic calendar events (e.g. CPI, jobs reports, central bank
   * rate decisions), optionally filtered by country, impact, and event time range.
   *
   * Absent a `timestamp` lower bound, results default to events from the start of
   * the previous trading day (America/New_York); absent an upper bound, results
   * default through 7 days from today (America/New_York).
   *
   * @example
   * ```ts
   * const response =
   *   await client.v1.calendar.getEconomicEventsCalendar();
   * ```
   */
  getEconomicEventsCalendar(
    query: CalendarGetEconomicEventsCalendarParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<CalendarGetEconomicEventsCalendarResponse> {
    return this._client.get('/v1/calendars/economic-events', { query, ...options });
  }

  /**
   * Retrieves comprehensive trading hours including pre-market, regular, and
   * after-hours sessions. Returns market status, session times, and next session
   * schedules.
   *
   * @example
   * ```ts
   * const response =
   *   await client.v1.calendar.getMarketHoursCalendar();
   * ```
   */
  getMarketHoursCalendar(
    query: CalendarGetMarketHoursCalendarParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<CalendarGetMarketHoursCalendarResponse> {
    return this._client.get('/v1/calendars/market-hours', { query, ...options });
  }
}

/**
 * Current server time and market clock information
 */
export interface ClockDetail {
  /**
   * Current server time in UTC
   */
  clock: string;
}

/**
 * Day type for market hours - indicates the type of trading day
 */
export type DayType = 'TRADING_DAY' | 'EARLY_CLOSE' | 'HOLIDAY' | 'WEEKEND';

/**
 * A single economic calendar event.
 *
 * Coverage spans roughly 365 days back to 90 days forward. `estimate` and `actual`
 * are frequently absent for minor releases, speeches, and holidays. The calendar
 * refreshes daily (around 7am ET), so `actual` can trail the real-world print by
 * up to a day; a null `actual` before the print is expected, not missing data.
 */
export interface EconomicEvent {
  /**
   * ISO 3166-1 alpha-2 country code, or `EU`.
   */
  country: string;

  /**
   * Event name as reported by the provider.
   */
  name: string;

  /**
   * UTC instant of the event.
   */
  timestamp: string;

  /**
   * Actual reported value. Null before the print, or if the provider never reports
   * one for this event. When a null/undefined value is observed, it indicates that
   * there is no available data.
   */
  actual?: string | null;

  /**
   * Change from the previous value. When a null/undefined value is observed, it
   * indicates that there is no available data.
   */
  change?: string | null;

  /**
   * Change from the previous value, as a percentage. When a null/undefined value is
   * observed, it indicates that there is no available data.
   */
  change_percentage?: string | null;

  /**
   * Currency associated with the event, if applicable. When a null/undefined value
   * is observed, it indicates that there is no available data.
   */
  currency?: string | null;

  /**
   * Analyst-estimated value. When a null/undefined value is observed, it indicates
   * that there is no available data.
   */
  estimate?: string | null;

  /**
   * Expected market impact, if known. When a null/undefined value is observed, it
   * indicates that there is no available data.
   */
  impact?: EconomicEventImpact | null;

  /**
   * Previous period's reported value. When a null/undefined value is observed, it
   * indicates that there is no available data.
   */
  previous?: string | null;

  /**
   * Unit of the numeric value fields, if known. When a null/undefined value is
   * observed, it indicates that there is no available data.
   */
  unit?: EconomicEventUnit | null;
}

/**
 * Market impact of an economic calendar event.
 */
export type EconomicEventImpact = 'NONE' | 'LOW' | 'MEDIUM' | 'HIGH';

export type EconomicEventList = Array<EconomicEvent>;

/**
 * Unit of an economic calendar event's numeric values. Known values: `%`, `K`
 * (thousand), `M` (million), `B` (billion), `T` (trillion), `Points`. Any other
 * provider-supplied string passes through unchanged.
 */
export type EconomicEventUnit = string;

/**
 * Comprehensive market hours information for a specific market and date
 */
export interface MarketHoursDetail {
  /**
   * Current time in market timezone with offset
   */
  current_time: string;

  /**
   * The date for which market hours are provided
   */
  date: string;

  /**
   * Market type identifier
   */
  market: MarketType;

  /**
   * Human-readable market name
   */
  market_name: string;

  /**
   * Next trading day's session schedules, with time_until fields when `date` is
   * today
   */
  next_sessions: TradingSessions;

  /**
   * Market status information
   */
  status: MarketStatus;

  /**
   * IANA timezone identifier for the market
   */
  timezone: string;

  /**
   * Trading session schedules for the requested date with time_until fields
   */
  today_sessions: TradingSessions;
}

export type MarketHoursDetailList = Array<MarketHoursDetail>;

/**
 * Session type for market hours
 */
export type MarketSessionType = 'overnight' | 'pre_market' | 'regular' | 'after_hours' | 'weekend';

/**
 * Market status information
 */
export interface MarketStatus {
  /**
   * The type of trading day
   */
  day_type: DayType;

  /**
   * Whether the market is currently open (real-time)
   */
  is_open: boolean;

  /**
   * Current session type if market is open, null if closed When a null/undefined
   * value is observed, it indicates it does not apply.
   */
  current_session?: MarketSessionType | null;

  /**
   * Schedule of `current_session`, wherever it falls in `today_sessions` or
   * `next_sessions`. Null if the market is closed or `date` is not today. When a
   * null/undefined value is observed, it indicates it does not apply.
   */
  current_session_window?: SessionSchedule | null;

  /**
   * The next session to open. Null if `date` is not today. When a null/undefined
   * value is observed, it indicates it does not apply.
   */
  next_session?: MarketSessionType | null;

  /**
   * Schedule of `next_session`. It can fall after `next_sessions` when the next
   * trading day's session is already open. Null if `date` is not today. When a
   * null/undefined value is observed, it indicates it does not apply.
   */
  next_session_window?: SessionSchedule | null;
}

/**
 * Market type for market hours calendar endpoint
 */
export type MarketType = 'us_equities' | 'us_options' | 'us_event_contracts';

/**
 * Session schedule with open and close timestamps
 */
export interface SessionSchedule {
  /**
   * Session close timestamp with timezone offset
   */
  close: string;

  /**
   * Session open timestamp with timezone offset
   */
  open: string;

  /**
   * ISO 8601 duration until session closes. Null if session is not currently open.
   * When a null/undefined value is observed, it indicates it does not apply.
   */
  time_until_close?: string | null;

  /**
   * ISO 8601 duration until session opens. Null if session has already started or
   * closed. When a null/undefined value is observed, it indicates it does not apply.
   */
  time_until_open?: string | null;
}

/**
 * Trading sessions for a market day with full timestamps
 */
export interface TradingSessions {
  /**
   * After-hours session schedule, null if not available When a null/undefined value
   * is observed, it indicates it does not apply.
   */
  after_hours?: SessionSchedule | null;

  /**
   * Scheduled maintenance window. The market is closed inside it, even when it falls
   * within another session. Null if none is scheduled for the day. When a
   * null/undefined value is observed, it indicates it does not apply.
   */
  maintenance?: SessionSchedule | null;

  /**
   * Overnight session schedule (prior evening through early morning), null if not
   * available When a null/undefined value is observed, it indicates it does not
   * apply.
   */
  overnight?: SessionSchedule | null;

  /**
   * Pre-market session schedule, null if not available When a null/undefined value
   * is observed, it indicates it does not apply.
   */
  pre_market?: SessionSchedule | null;

  /**
   * Regular trading session schedule, null if holiday/weekend When a null/undefined
   * value is observed, it indicates it does not apply.
   */
  regular?: SessionSchedule | null;

  /**
   * Weekend session schedule, present only for the first trading day after a
   * weekend; null otherwise When a null/undefined value is observed, it indicates it
   * does not apply.
   */
  weekend?: SessionSchedule | null;
}

export interface CalendarGetClockResponse extends Shared.BaseResponse {
  /**
   * Current server time and market clock information
   */
  data: ClockDetail;
}

export interface CalendarGetEconomicEventsCalendarResponse extends Shared.BaseResponse {
  data: EconomicEventList;
}

export interface CalendarGetMarketHoursCalendarResponse extends Shared.BaseResponse {
  data: MarketHoursDetailList;
}

export interface CalendarGetEconomicEventsCalendarParams {
  /**
   * Comma-separated ISO 3166-1 alpha-2 country codes (or `EU`) to filter by.
   * Defaults to `US` when omitted.
   */
  country?: string;

  /**
   * Comma-separated impact levels to filter by.
   */
  impact?: Array<'NONE' | 'LOW' | 'MEDIUM' | 'HIGH'>;

  /**
   * The number of items to return per page. Only used when page_token is not
   * provided. A value of 0 is rejected; a value above the maximum is treated as the
   * maximum.
   */
  page_size?: number;

  /**
   * Token for retrieving the next or previous page of results. Contains encoded
   * pagination state; when provided, page_size is ignored.
   */
  page_token?: string;

  timestamp?: CalendarGetEconomicEventsCalendarParams.Timestamp;
}

export namespace CalendarGetEconomicEventsCalendarParams {
  export interface Timestamp {
    /**
     * Return only rows where `timestamp` is strictly after the given value. A bare
     * `YYYY-MM-DD` date expands to the end of that day (UTC), so this matches from the
     * start of the following day. See
     * [Range filters](https://docs.clearstreet.com/guides/api-fundamentals#range-filters)
     * for accepted formats, bare-date expansion, and combining bounds. Returns 400 if
     * the resulting range is inverted.
     */
    gt?: string;

    /**
     * Return only rows where `timestamp` is on or after the given value. A bare
     * `YYYY-MM-DD` date expands to the start of that day (UTC). See
     * [Range filters](https://docs.clearstreet.com/guides/api-fundamentals#range-filters)
     * for accepted formats, bare-date expansion, and combining bounds. Returns 400 if
     * the resulting range is inverted.
     */
    gte?: string;

    /**
     * Return only rows where `timestamp` is strictly before the given value. A bare
     * `YYYY-MM-DD` date expands to the start of that day (UTC). See
     * [Range filters](https://docs.clearstreet.com/guides/api-fundamentals#range-filters)
     * for accepted formats, bare-date expansion, and combining bounds. Returns 400 if
     * the resulting range is inverted.
     */
    lt?: string;

    /**
     * Return only rows where `timestamp` is on or before the given value. A bare
     * `YYYY-MM-DD` date expands to the end of that day (UTC), so this matches through
     * the end of that day. See
     * [Range filters](https://docs.clearstreet.com/guides/api-fundamentals#range-filters)
     * for accepted formats, bare-date expansion, and combining bounds. Returns 400 if
     * the resulting range is inverted.
     */
    lte?: string;
  }
}

export interface CalendarGetMarketHoursCalendarParams {
  /**
   * The date to query market hours for (YYYY-MM-DD). Defaults to today.
   */
  date?: string;

  /**
   * Market type to query. If omitted, returns us_equities and us_options.
   */
  market?: 'us_equities' | 'us_options' | 'us_event_contracts';
}

export declare namespace Calendar {
  export {
    type ClockDetail as ClockDetail,
    type DayType as DayType,
    type EconomicEvent as EconomicEvent,
    type EconomicEventImpact as EconomicEventImpact,
    type EconomicEventList as EconomicEventList,
    type EconomicEventUnit as EconomicEventUnit,
    type MarketHoursDetail as MarketHoursDetail,
    type MarketHoursDetailList as MarketHoursDetailList,
    type MarketSessionType as MarketSessionType,
    type MarketStatus as MarketStatus,
    type MarketType as MarketType,
    type SessionSchedule as SessionSchedule,
    type TradingSessions as TradingSessions,
    type CalendarGetClockResponse as CalendarGetClockResponse,
    type CalendarGetEconomicEventsCalendarResponse as CalendarGetEconomicEventsCalendarResponse,
    type CalendarGetMarketHoursCalendarResponse as CalendarGetMarketHoursCalendarResponse,
    type CalendarGetEconomicEventsCalendarParams as CalendarGetEconomicEventsCalendarParams,
    type CalendarGetMarketHoursCalendarParams as CalendarGetMarketHoursCalendarParams,
  };
}
