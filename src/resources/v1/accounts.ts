// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import * as V1API from './v1';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * Manage trading accounts, balances, and portfolio history.
 */
export class Accounts extends APIResource {
  /**
   * Fetch account balance information
   *
   * @example
   * ```ts
   * const response =
   *   await client.v1.accounts.getAccountBalances(0);
   * ```
   */
  getAccountBalances(
    accountID: number,
    query: AccountGetAccountBalancesParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AccountGetAccountBalancesResponse> {
    return this._client.get(path`/v1/accounts/${accountID}/balances`, { query, ...options });
  }

  /**
   * Fetch account details by ID, including the mailing address, date of birth, phone
   * number, and country of tax residency of the account-holder entity when on file.
   *
   * @example
   * ```ts
   * const response = await client.v1.accounts.getAccountByID(0);
   * ```
   */
  getAccountByID(accountID: number, options?: RequestOptions): APIPromise<AccountGetAccountByIDResponse> {
    return this._client.get(path`/v1/accounts/${accountID}`, options);
  }

  /**
   * List accounts the authenticated user has permission to access.
   *
   * Results can be narrowed with the optional `account_id` and `account_name`
   * filters. `account_id` is a lexicographic prefix match on the decimal account id
   * (e.g. `100` matches `100345` and `100567`); `account_name` is a case-insensitive
   * substring match on the account's full name. When both are supplied an account
   * must match both. When neither is supplied every accessible account is returned.
   *
   * @example
   * ```ts
   * const response = await client.v1.accounts.getAccounts();
   * ```
   */
  getAccounts(
    query: AccountGetAccountsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AccountGetAccountsResponse> {
    return this._client.get('/v1/accounts', { query, ...options });
  }

  /**
   * Results are paginated.
   *
   * @example
   * ```ts
   * const response =
   *   await client.v1.accounts.getNonTradeActivities(0);
   * ```
   */
  getNonTradeActivities(
    accountID: number,
    query: AccountGetNonTradeActivitiesParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AccountGetNonTradeActivitiesResponse> {
    return this._client.get(path`/v1/accounts/${accountID}/non-trade-activities`, { query, ...options });
  }

  /**
   * Retrieves daily portfolio history for the specified account.
   *
   * @example
   * ```ts
   * const response =
   *   await client.v1.accounts.getPortfolioHistory(0, {
   *     start_date: '2019-12-27',
   *   });
   * ```
   */
  getPortfolioHistory(
    accountID: number,
    query: AccountGetPortfolioHistoryParams,
    options?: RequestOptions,
  ): APIPromise<AccountGetPortfolioHistoryResponse> {
    return this._client.get(path`/v1/accounts/${accountID}/portfolio-history`, { query, ...options });
  }

  /**
   * Update account risk settings
   *
   * @example
   * ```ts
   * const response = await client.v1.accounts.patchAccountByID(
   *   0,
   * );
   * ```
   */
  patchAccountByID(
    accountID: number,
    body: AccountPatchAccountByIDParams,
    options?: RequestOptions,
  ): APIPromise<AccountPatchAccountByIDResponse> {
    return this._client.patch(path`/v1/accounts/${accountID}`, { body, ...options });
  }
}

/**
 * Represents a trading account
 */
export interface Account {
  /**
   * The unique identifier for the account
   */
  id: number;

  /**
   * The account holder entity identifier
   */
  account_holder_entity_id: number;

  /**
   * Whether the account holder is a natural person or a legal entity.
   */
  account_holder_entity_kind: AccountHolderEntityKind;

  /**
   * The full legal name of the account
   */
  full_name: string;

  /**
   * The date the account was opened
   */
  open_date: string;

  /**
   * The options level of the account
   */
  options_level: number;

  /**
   * The short name of the account
   */
  short_name: string;

  /**
   * The current status of the account
   */
  status: AccountStatus;

  /**
   * The sub-type of account
   */
  subtype: AccountSubtype;

  /**
   * The type of account
   */
  type: AccountType;

  /**
   * The date the account was closed, if applicable When a null/undefined value is
   * observed, it indicates it does not apply.
   */
  close_date?: string | null;
}

/**
 * Represents the balance details for a trading account
 */
export interface AccountBalances {
  /**
   * The unique identifier for the account
   */
  account_id: number;

  /**
   * The total buying power available in the account: base buying power plus the open
   * order adjustment, where base buying power is maintenance margin excess times the
   * multiplier for intraday and overnight margin excess times the multiplier for
   * overnight.
   */
  buying_power: string;

  /**
   * Currency identifier for all monetary values.
   */
  currency: string;

  /**
   * The session whose values the engine is applying to these balances.
   * `buying_power`, `multiplier`, and `margin_details.usage` reflect this session. A
   * closed market reports `overnight`.
   */
  current_session: MarginSession;

  /**
   * Difference between current equity and start-of-day equity.
   */
  daily_change: string;

  /**
   * Total profit or loss since start of day.
   */
  daily_pnl: string;

  /**
   * Realized profit or loss since start of day.
   */
  daily_realized_pnl: string;

  /**
   * Total unrealized profit or loss across all positions relative to prior close.
   */
  daily_unrealized_pnl: string;

  /**
   * The total equity in the account: cash plus long market value plus short market
   * value, where short market value is negative.
   */
  equity: string;

  /**
   * The total market value of all long positions.
   */
  long_market_value: string;

  /**
   * The applicable margin model for the account
   */
  margin_type: MarginType;

  /**
   * Buying power correction from open orders, computed as projected buying power
   * minus actual buying power. A negative value means open orders are consuming
   * buying power.
   */
  open_order_adjustment: string;

  /**
   * The amount of cash that is settled and available for withdrawal or trading.
   */
  settled_cash: string;

  /**
   * Start-of-day snapshot balances.
   */
  sod: AccountBalancesSod;

  /**
   * Trade-date effective cash.
   */
  trade_cash: string;

  /**
   * Total unrealized profit or loss across all open positions.
   */
  unrealized_pnl: string;

  /**
   * Trade-date unsettled cash credits.
   */
  unsettled_credits: string;

  /**
   * Trade-date unsettled cash debits.
   */
  unsettled_debits: string;

  /**
   * The amount of cash currently available to withdraw.
   */
  withdrawable_cash: string;

  /**
   * Margin-account-only details. When a null/undefined value is observed, it
   * indicates it does not apply.
   */
  margin_details?: MarginDetails | null;

  /**
   * Margin multiplier: 4 during intraday sessions (pre-market, regular, and
   * after-hours) and 2 during the overnight session. When a null/undefined value is
   * observed, it indicates it does not apply.
   */
  multiplier?: string | null;

  /**
   * Prediction-market buying power in the same currency as the account balances.
   */
  prediction_market?: PredictionMarketBalances;

  /**
   * The total market value of all short positions. When null/undefined, the value
   * should be assumed to be zero. The field is omitted to simplify the response.
   */
  short_market_value?: string | null;

  /**
   * The intraday special memorandum account (SMA) of the account holder. Omitted
   * when no SMA is available for the current trade date, or when the account holder
   * has more than one open account. When a null/undefined value is observed, it
   * indicates that there is no available data.
   */
  sma?: AccountBalancesSma | null;
}

/**
 * The intraday special memorandum account (SMA) of an account holder.
 *
 * The SMA belongs to the account holder, not to one account. The API returns it
 * only when the account holder has a single open account.
 */
export interface AccountBalancesSma {
  /**
   * The time the SMA was calculated as of (UTC). During a trade date the API returns
   * the last published value, so use this time to judge how current the value is.
   */
  asof: string;

  /**
   * The SMA amount in the account currency. The value can be negative.
   */
  value: string;
}

export interface AccountBalancesSod {
  /**
   * Start-of-day buying power.
   */
  buying_power: string;

  /**
   * Start-of-day equity.
   */
  equity: string;

  /**
   * Start-of-day long market value.
   */
  long_market_value: string;

  /**
   * Start-of-day short market value.
   */
  short_market_value: string;

  /**
   * Timestamp for the start-of-day values. When a null/undefined value is observed,
   * it indicates that there is no available data.
   */
  asof?: string | null;

  /**
   * Start-of-day maintenance margin excess: the difference between equity and the
   * maintenance margin requirement. When a null/undefined value is observed, it
   * indicates it does not apply.
   */
  maintenance_margin_excess?: string | null;

  /**
   * Start-of-day maintenance margin requirement: the amount of equity required to
   * maintain current positions. When a null/undefined value is observed, it
   * indicates it does not apply.
   */
  maintenance_margin_requirement?: string | null;

  /**
   * Start-of-day trade cash. When a null/undefined value is observed, it indicates
   * it does not apply.
   */
  trade_cash?: string | null;
}

/**
 * Whether an account holder is a natural person or a legal entity.
 */
export type AccountHolderEntityKind = 'NATURAL_PERSON' | 'LEGAL_ENTITY' | 'OTHER';

export type AccountList = Array<Account>;

export interface AccountSettings {
  /**
   * Risk settings for the account When a null/undefined value is observed, it
   * indicates that there is no available data.
   */
  risk?: RiskSettings | null;
}

/**
 * Account status
 */
export type AccountStatus = 'ACTIVE' | 'INACTIVE' | 'CLOSED';

/**
 * Account subtype classification providing more granular categorization
 */
export type AccountSubtype = 'CASH' | 'MARGIN' | 'OTHER';

/**
 * Account type classification
 */
export type AccountType = 'CUSTOMER' | 'OTHER';

/**
 * Represents a trading account
 */
export interface AccountWithPersonalDetails {
  /**
   * The unique identifier for the account
   */
  id: number;

  /**
   * The account holder entity identifier
   */
  account_holder_entity_id: number;

  /**
   * Whether the account holder is a natural person or a legal entity.
   */
  account_holder_entity_kind: AccountHolderEntityKind;

  /**
   * The full legal name of the account
   */
  full_name: string;

  /**
   * The date the account was opened
   */
  open_date: string;

  /**
   * The options level of the account
   */
  options_level: number;

  /**
   * The short name of the account
   */
  short_name: string;

  /**
   * The current status of the account
   */
  status: AccountStatus;

  /**
   * The sub-type of account
   */
  subtype: AccountSubtype;

  /**
   * The type of account
   */
  type: AccountType;

  /**
   * The date the account was closed, if applicable When a null/undefined value is
   * observed, it indicates it does not apply.
   */
  close_date?: string | null;

  /**
   * The country of tax residency of the account-holder entity. `null` when not on
   * file or entity reference data is unavailable. When a null/undefined value is
   * observed, it indicates that there is no available data.
   */
  country_of_tax_residency?: string | null;

  /**
   * The date of birth of the account holder's primary contact. `null` when not on
   * file or entity reference data is unavailable. When a null/undefined value is
   * observed, it indicates that there is no available data.
   */
  date_of_birth?: string | null;

  /**
   * The mailing address of the account-holder entity. `null` when no mailing address
   * is on file or entity reference data is unavailable. When a null/undefined value
   * is observed, it indicates that there is no available data.
   */
  mailing_address?: Address | null;

  /**
   * The phone number of the account holder's primary contact. `null` when not on
   * file or entity reference data is unavailable. When a null/undefined value is
   * observed, it indicates that there is no available data.
   */
  phone_number?: string | null;
}

/**
 * The states exposed by this endpoint.
 */
export type ActivityState = 'SETTLED' | 'CANCELLED';

/**
 * Type of an activity.
 */
export type ActivityType =
  | 'MONEY_MOVEMENT'
  | 'INTEREST'
  | 'FEE'
  | 'DIVIDEND'
  | 'OPTION_EVENT'
  | 'TRANSFER'
  | 'CORPORATE_ACTION'
  | 'TAX_WITHHOLDING'
  | 'ADJUSTMENT'
  | 'REWARDS'
  | 'OTHER';

/**
 * A postal address.
 */
export interface Address {
  /**
   * City
   */
  city: string;

  /**
   * Country
   */
  country: string;

  /**
   * First street address line
   */
  line1: string;

  /**
   * Postal code
   */
  postal_code: string;

  /**
   * Second street address line When a null/undefined value is observed, it indicates
   * it does not apply.
   */
  line2?: string | null;

  /**
   * State or province When a null/undefined value is observed, it indicates it does
   * not apply.
   */
  state?: string | null;
}

export interface MarginDetails {
  /**
   * The difference between equity and the initial margin requirement.
   */
  initial_margin_excess: string;

  /**
   * The amount of equity required to open new positions.
   */
  initial_margin_requirement: string;

  /**
   * Intraday session margin calculation details.
   */
  intraday_details: MarginSessionDetails;

  /**
   * The difference between equity and the maintenance margin requirement.
   */
  maintenance_margin_excess: string;

  /**
   * The amount of equity required to maintain current positions.
   */
  maintenance_margin_requirement: string;

  /**
   * Overnight session margin calculation details.
   */
  overnight_details: MarginSessionDetails;

  /**
   * The difference between equity and the overnight margin requirement.
   */
  overnight_margin_excess: string;

  /**
   * The amount of equity required to hold current positions overnight.
   */
  overnight_margin_requirement: string;

  /**
   * Optional top margin contributors, returned only when explicitly requested.
   */
  top_contributors?: Array<MarginTopContributor>;

  /**
   * Current usage totals. When a null/undefined value is observed, it indicates that
   * there is no available data.
   */
  usage?: MarginDetailsUsage | null;
}

export interface MarginDetailsUsage {
  /**
   * The total margin available in the current model.
   */
  total: string;

  /**
   * The amount of margin that is currently being utilized.
   */
  used: string;
}

/**
 * The leverage of a Reg T margin account.
 */
export type MarginMultiplier = '1' | '4';

/**
 * The margin session applied to an account's balances.
 */
export type MarginSession = 'intraday' | 'overnight';

export interface MarginSessionDetails {
  /**
   * Maximum buying power available in the account during the session: base buying
   * power plus the open order adjustment, where base buying power is maintenance
   * margin excess times the multiplier for intraday and overnight margin excess
   * times the multiplier for overnight.
   */
  buying_power: string;

  /**
   * Margin multiplier for the session: 4 during intraday sessions (pre-market,
   * regular, and after-hours) and 2 during the overnight session.
   */
  multiplier?: string | null;
}

export interface MarginTopContributor {
  /**
   * Initial margin requirement attributable to this underlying.
   */
  initial_margin_requirement: string;

  /**
   * Maintenance margin requirement attributable to this underlying.
   */
  maintenance_margin_requirement: string;

  /**
   * Net market value attributable to this underlying.
   */
  market_value: string;

  /**
   * Overnight margin requirement attributable to this underlying.
   */
  overnight_margin_requirement: string;

  /**
   * UUID of the underlying security contributing to margin requirement.
   */
  underlying_instrument_id: string;
}

/**
 * An account's margin type
 */
export type MarginType =
  | 'OTHER'
  | 'NONE'
  | 'PORTFOLIO_MARGIN'
  | 'RISK_BASED_HAIRCUT_BROKER_DEALER'
  | 'REG_T'
  | 'RISK_BASED_HAIRCUT_MARKET_MAKER'
  | 'CIRO'
  | 'FUTURES_NLV'
  | 'FUTURES_TOT_EQ';

export interface NonTradeActivity {
  /**
   * ID for the activity, in UUID-v7 format.
   */
  id: string;

  /**
   * Account ID
   */
  account_id: string;

  /**
   * Subtype within its `activity_type`.
   */
  activity_subtype: string;

  /**
   * Categorization for the activity.
   */
  activity_type: ActivityType;

  /**
   * Cash amount change.
   */
  amount: string;

  /**
   * The creation time at UTC, when this activity became part of the ledger
   */
  created_at: string;

  /**
   * Currency of the cash amount. Always USD for now.
   */
  currency: string;

  /**
   * Effective date for the activity
   */
  effective_date: string;

  /**
   * Memo
   */
  memo: string;

  /**
   * Quantity change in the instrument.
   */
  qty: string;

  /**
   * State for this activity.
   */
  state: ActivityState;

  /**
   * Reference ID for the record that is being cancelled. Present only on records
   * where the activity state is 'cancelled'. The contents of this fields points at
   * the reference_id of the original record that is being cancelled by this record.
   */
  cancelled_reference_id?: string | null;

  /**
   * Instrument identifier. Omitted when the activity has no single resolvable
   * instrument.
   */
  instrument_id?: string | null;

  /**
   * The security type. Omitted when the activity has no single resolvable
   * instrument.
   */
  instrument_type?: V1API.SecurityType | null;

  /**
   * Reference ID for the activity, in ULID format. Present only on records where
   * activity state is 'settled'. When a activity is cancelled, the cancelation
   * record is pointing at this reference_id.
   */
  reference_id?: string | null;

  /**
   * Symbol of the instrument. Omitted when the activity has no single resolvable
   * instrument.
   */
  symbol?: string | null;
}

export type NonTradeActivityList = Array<NonTradeActivity>;

export interface PortfolioHistoryResponse {
  segments: Array<PortfolioHistorySegment>;
}

export interface PortfolioHistorySegment {
  /**
   * The date for this segment
   */
  date: string;

  /**
   * The equity at the end of the trading day.
   */
  eod_equity: string;

  /**
   * Sum of the profit and loss realized from position closing trading activity.
   */
  realized_pnl: string;

  /**
   * The equity at the start of the trading day.
   */
  sod_equity: string;

  /**
   * Sum of the profit and loss from market changes.
   */
  unrealized_pnl: string;

  /**
   * Amount bought MTM
   */
  bought_notional?: string | null;

  /**
   * Sum of the profit and loss from intraday trading activities for the trading day.
   */
  day_pnl?: string | null;

  /**
   * P&L after netting all realized and unrealized P&L, adjustments, dividends,
   * change in accruals, income and expenses
   */
  net_pnl?: string | null;

  /**
   * P&L attributable to start-of-day (carried) positions from market movement during
   * this trading day.
   */
  position_pnl?: string | null;

  /**
   * Amount sold MTM
   */
  sold_notional?: string | null;
}

/**
 * Prediction-market buying power in the same currency as the account balances.
 */
export interface PredictionMarketBalances {
  /**
   * Unlevered prediction-market buying power from the shared cash pool, after order
   * and withdrawal holds. This draws on the same funds as Securities buying power;
   * the two values must not be added together.
   */
  buying_power: string;
}

/**
 * Risk settings for an account
 */
export interface RiskSettings {
  /**
   * When a null/undefined value is observed, it indicates that there is no available
   * data.
   */
  margin_multiplier?: MarginMultiplier | null;

  /**
   * The maximum notional value available to the account. On update, a value must be
   * 0 or greater, `null` clears the limit, and omitting the field leaves the limit
   * unchanged. When a null/undefined value is observed, it indicates that there is
   * no available data.
   */
  max_notional?: string | null;
}

/**
 * Changes to an account's risk settings. Omit a field to leave it unchanged.
 */
export interface RiskSettingsUpdate {
  /**
   * The margin multiplier of a Reg T margin account: `"1"` for cash only, `"4"` for
   * full Reg T margin. Only a Reg T margin account may set it. `"4"` replaces a
   * `"1"` the account chose, never a limit Clear Street set, so the response can
   * give `"1"` after a request for `"4"`. It cannot be `null`.
   */
  margin_multiplier?: MarginMultiplier;

  /**
   * The maximum notional value available to the account: 0 or greater. `null` clears
   * the limit.
   */
  max_notional?: string | null;
}

/**
 * Request to update account settings
 */
export interface UpdateAccountSettingsRequest {
  /**
   * Risk settings for the account
   */
  risk?: RiskSettingsUpdate | null;
}

export interface AccountGetAccountBalancesResponse extends Shared.BaseResponse {
  /**
   * Represents the balance details for a trading account
   */
  data: AccountBalances;
}

export interface AccountGetAccountByIDResponse extends Shared.BaseResponse {
  /**
   * Represents a trading account
   */
  data: AccountWithPersonalDetails;
}

export interface AccountGetAccountsResponse extends Shared.BaseResponse {
  data: AccountList;
}

export interface AccountGetNonTradeActivitiesResponse extends Shared.BaseResponse {
  data: NonTradeActivityList;
}

export interface AccountGetPortfolioHistoryResponse extends Shared.BaseResponse {
  data: PortfolioHistoryResponse;
}

export interface AccountPatchAccountByIDResponse extends Shared.BaseResponse {
  data: AccountSettings;
}

export interface AccountGetAccountBalancesParams {
  /**
   * Limit the number of top margin contributors returned.
   */
  top_margin_contributors_limit?: number;
}

export interface AccountGetAccountsParams {
  /**
   * Filter to accounts whose id starts with this value (lexicographic prefix match
   * on the decimal id, e.g. `100` matches `100345`).
   */
  account_id?: string;

  /**
   * Filter to accounts whose full name contains this value (case-insensitive
   * substring match).
   */
  account_name?: string;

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
}

export interface AccountGetNonTradeActivitiesParams {
  /**
   * Filter by activity type(s). Comma-delimited list. Example:
   * `activity_type=dividend,fee`.
   */
  activity_type?: Array<
    | 'MONEY_MOVEMENT'
    | 'INTEREST'
    | 'FEE'
    | 'DIVIDEND'
    | 'OPTION_EVENT'
    | 'TRANSFER'
    | 'CORPORATE_ACTION'
    | 'TAX_WITHHOLDING'
    | 'ADJUSTMENT'
    | 'REWARDS'
    | 'OTHER'
  >;

  /**
   * The start date and time for the query range, inclusive (ISO 8601 format)
   */
  from?: string;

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

  /**
   * The end date and time for the query range, inclusive (ISO 8601 format)
   */
  to?: string;
}

export interface AccountGetPortfolioHistoryParams {
  /**
   * Start date for the portfolio history range, in YYYY-MM-DD format.
   */
  start_date: string;

  /**
   * Defaults to today in America/New_York when omitted.
   */
  end_date?: string;
}

export interface AccountPatchAccountByIDParams {
  /**
   * Risk settings for the account
   */
  risk?: RiskSettingsUpdate | null;
}

export declare namespace Accounts {
  export {
    type Account as Account,
    type AccountBalances as AccountBalances,
    type AccountBalancesSma as AccountBalancesSma,
    type AccountBalancesSod as AccountBalancesSod,
    type AccountHolderEntityKind as AccountHolderEntityKind,
    type AccountList as AccountList,
    type AccountSettings as AccountSettings,
    type AccountStatus as AccountStatus,
    type AccountSubtype as AccountSubtype,
    type AccountType as AccountType,
    type AccountWithPersonalDetails as AccountWithPersonalDetails,
    type ActivityState as ActivityState,
    type ActivityType as ActivityType,
    type Address as Address,
    type MarginDetails as MarginDetails,
    type MarginDetailsUsage as MarginDetailsUsage,
    type MarginMultiplier as MarginMultiplier,
    type MarginSession as MarginSession,
    type MarginSessionDetails as MarginSessionDetails,
    type MarginTopContributor as MarginTopContributor,
    type MarginType as MarginType,
    type NonTradeActivity as NonTradeActivity,
    type NonTradeActivityList as NonTradeActivityList,
    type PortfolioHistoryResponse as PortfolioHistoryResponse,
    type PortfolioHistorySegment as PortfolioHistorySegment,
    type PredictionMarketBalances as PredictionMarketBalances,
    type RiskSettings as RiskSettings,
    type RiskSettingsUpdate as RiskSettingsUpdate,
    type UpdateAccountSettingsRequest as UpdateAccountSettingsRequest,
    type AccountGetAccountBalancesResponse as AccountGetAccountBalancesResponse,
    type AccountGetAccountByIDResponse as AccountGetAccountByIDResponse,
    type AccountGetAccountsResponse as AccountGetAccountsResponse,
    type AccountGetNonTradeActivitiesResponse as AccountGetNonTradeActivitiesResponse,
    type AccountGetPortfolioHistoryResponse as AccountGetPortfolioHistoryResponse,
    type AccountPatchAccountByIDResponse as AccountPatchAccountByIDResponse,
    type AccountGetAccountBalancesParams as AccountGetAccountBalancesParams,
    type AccountGetAccountsParams as AccountGetAccountsParams,
    type AccountGetNonTradeActivitiesParams as AccountGetNonTradeActivitiesParams,
    type AccountGetPortfolioHistoryParams as AccountGetPortfolioHistoryParams,
    type AccountPatchAccountByIDParams as AccountPatchAccountByIDParams,
  };
}
