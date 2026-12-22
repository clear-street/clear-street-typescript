// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as OrdersAPI from './orders';
import * as Shared from '../shared';
import * as V1API from './v1';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * Place, monitor, and manage trading orders.
 */
export class Orders extends APIResource {
  /**
   * Cancel all orders for an account
   *
   * @example
   * ```ts
   * const response = await client.v1.orders.cancelAllOpenOrders(
   *   0,
   * );
   * ```
   */
  cancelAllOpenOrders(
    accountID: number,
    params: OrderCancelAllOpenOrdersParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<OrderCancelAllOpenOrdersResponse> {
    const { instrument_ids, instrument_type, side, type } = params ?? {};
    return this._client.delete(path`/v1/accounts/${accountID}/orders`, {
      query: { instrument_ids, instrument_type, side, type },
      ...options,
    });
  }

  /**
   * Cancel a specific order
   *
   * @example
   * ```ts
   * const response = await client.v1.orders.cancelOpenOrder(
   *   'order_id',
   *   { account_id: 0 },
   * );
   * ```
   */
  cancelOpenOrder(
    orderID: string,
    params: OrderCancelOpenOrderParams,
    options?: RequestOptions,
  ): APIPromise<OrderCancelOpenOrderResponse> {
    const { account_id } = params;
    return this._client.delete(path`/v1/accounts/${account_id}/orders/${orderID}`, options);
  }

  /**
   * Retrieves filled and partially-filled execution reports for the specified
   * trading account, ordered by transaction time (nanosecond precision) descending.
   *
   * @example
   * ```ts
   * const response = await client.v1.orders.getExecutions(0);
   * ```
   */
  getExecutions(
    accountID: number,
    query: OrderGetExecutionsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<OrderGetExecutionsResponse> {
    return this._client.get(path`/v1/accounts/${accountID}/executions`, { query, ...options });
  }

  /**
   * Fetch a single order. The `{order_id}` path parameter accepts either the order's
   * `id` or its `client_order_id`. A `client_order_id` can only be used while the
   * order is open; after that, use the `id` returned in every order response, or
   * find the order with the list-orders endpoint's `order_ids` filter, which accepts
   * both identifiers at any time.
   *
   * @example
   * ```ts
   * const response = await client.v1.orders.getOrderByID(
   *   'order_id',
   *   { account_id: 0 },
   * );
   * ```
   */
  getOrderByID(
    orderID: string,
    params: OrderGetOrderByIDParams,
    options?: RequestOptions,
  ): APIPromise<OrderGetOrderByIDResponse> {
    const { account_id } = params;
    return this._client.get(path`/v1/accounts/${account_id}/orders/${orderID}`, options);
  }

  /**
   * List orders for an account with optional filtering
   *
   * @example
   * ```ts
   * const response = await client.v1.orders.getOrders(0);
   * ```
   */
  getOrders(
    accountID: number,
    query: OrderGetOrdersParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<OrderGetOrdersResponse> {
    return this._client.get(path`/v1/accounts/${accountID}/orders`, { query, ...options });
  }

  /**
   * Preview the impact of orders without submitting them. For each order the engine
   * evaluates every pre-trade risk check and projects the account's balances and
   * positions as if the order were fully filled — at the limit price for limit
   * orders and at the current reference price for market orders. Orders are
   * evaluated independently: they do not see each other's projected fills. Nothing
   * is submitted and no account state changes.
   *
   * The response carries one result per requested order, in request order. When the
   * request contains more than one order, every order must carry a unique `id`,
   * which is echoed on its result. An order that cannot be previewed gets an `error`
   * on its own result without affecting the rest of the batch; the response is still
   * `200 OK` — per-order outcomes live only in the rows, and non-2xx statuses are
   * reserved for request-level failures (invalid batch, authorization, engine
   * unavailable).
   *
   * @example
   * ```ts
   * const response = await client.v1.orders.previewOrders(0, {
   *   preview: [
   *     {
   *       order_type: 'LIMIT',
   *       quantity: '100',
   *       side: 'BUY',
   *       time_in_force: 'DAY',
   *     },
   *     {
   *       order_type: 'LIMIT',
   *       quantity: '10',
   *       side: 'BUY',
   *       time_in_force: 'DAY',
   *     },
   *   ],
   * });
   * ```
   */
  previewOrders(
    accountID: number,
    params: OrderPreviewOrdersParams,
    options?: RequestOptions,
  ): APIPromise<OrderPreviewOrdersResponse> {
    const { preview } = params;
    return this._client.post(path`/v1/accounts/${accountID}/orders/preview`, { body: preview, ...options });
  }

  /**
   * Replace an order with new parameters
   *
   * @example
   * ```ts
   * const response = await client.v1.orders.replaceOrder(
   *   'order_id',
   *   { account_id: 0 },
   * );
   * ```
   */
  replaceOrder(
    orderID: string,
    params: OrderReplaceOrderParams,
    options?: RequestOptions,
  ): APIPromise<OrderReplaceOrderResponse> {
    const { account_id, ...body } = params;
    return this._client.patch(path`/v1/accounts/${account_id}/orders/${orderID}`, { body, ...options });
  }

  /**
   * Submit new orders
   *
   * @example
   * ```ts
   * const response = await client.v1.orders.submitOrders(0, {
   *   orders: [
   *     {
   *       order_type: 'LIMIT',
   *       quantity: '1',
   *       side: 'BUY',
   *       time_in_force: 'DAY',
   *     },
   *   ],
   * });
   * ```
   */
  submitOrders(
    accountID: number,
    params: OrderSubmitOrdersParams,
    options?: RequestOptions,
  ): APIPromise<OrderSubmitOrdersResponse> {
    const { orders } = params;
    return this._client.post(path`/v1/accounts/${accountID}/orders`, { body: orders, ...options });
  }
}

/**
 * A submitted order, as returned in response to an order request.
 */
export type ContingentOrderResponse = Order | OcoResponse | OtoResponse;

/**
 * Effective action inherited from the parent order, with a fill price for the
 * displayed outcome. The NO fill price is the cached payout minus the YES fill
 * price. The payout defaults to $1 when unavailable from the instrument cache.
 * This is the order's classification, not a per-fill open/close accounting
 * attribution.
 */
export interface EventContractExecution {
  /**
   * BUY or SELL of `outcome_side`, inherited from the parent classification.
   */
  action: Side;

  /**
   * Contract the parent order's effective action buys or sells.
   */
  outcome_side: EventContractSide;

  /**
   * Fill price for `outcome_side`. When a null/undefined value is observed, it
   * indicates that there is no available data.
   */
  price?: string | null;
}

/**
 * Effective action from the recorded order classification, with prices for the
 * displayed outcome. NO prices are the cached payout minus the corresponding YES
 * price. The payout defaults to $1 when unavailable from the instrument cache.
 * Existing top-level side and prices retain their YES-based meaning.
 */
export interface EventContractOrder {
  /**
   * BUY or SELL of `outcome_side` based on the order's recorded classification. The
   * label can change if the engine reclassifies a queued order at release.
   */
  action: Side;

  /**
   * Contract the effective action buys or sells.
   */
  outcome_side: EventContractSide;

  /**
   * Average fill price for `outcome_side`. Omitted before the first fill. When a
   * null/undefined value is observed, it indicates that there is no available data.
   */
  average_fill_price?: string | null;

  /**
   * Limit price for `outcome_side`. Omitted if there is no limit price. When a
   * null/undefined value is observed, it indicates that there is no available data.
   */
  limit_price?: string | null;
}

/**
 * Contract represented by the recorded order action.
 */
export type EventContractSide = 'YES' | 'NO';

/**
 * Represents a single fill of an order for an account.
 */
export interface Execution {
  /**
   * Unique identifier for this execution report.
   */
  id: string;

  /**
   * Identifier of the order this execution belongs to.
   */
  order_id: string;

  /**
   * Filled quantity. For a strategy-level multileg fill this is the net strategy
   * quantity, not a per-leg quantity.
   */
  quantity: string;

  /**
   * Side of the fill.
   */
  side: Side;

  /**
   * Transaction timestamp in nanosecond precision (UTC).
   */
  transaction_time: string;

  /**
   * Effective action inherited from the parent order, with a fill price for the
   * displayed outcome. The NO fill price is the cached payout minus the YES fill
   * price. The payout defaults to $1 when unavailable from the instrument cache.
   * This is the order's classification, not a per-fill open/close accounting
   * attribution.
   */
  event_contract_view?: EventContractExecution;

  /**
   * Fees charged to the account, broken out by kind.
   *
   * Amounts are in the instrument's currency, at the full precision the venue
   * reports. Statements round each fill's fee to the cent, so they can differ by a
   * fraction of a cent. A positive amount is charged to the account; a negative
   * amount is a rebate. New kinds of fee are added as new optional fields, and
   * `total` always includes them.
   */
  fees?: Fees;

  /**
   * Unique instrument identifier. `null` when this is a strategy-level multileg fill
   * whose legs are reported individually in `legs[]`. When a null/undefined value is
   * observed, it indicates it does not apply.
   */
  instrument_id?: string | null;

  /**
   * Individual legs of a strategy-level multileg fill. Omitted for single-security
   * and individual-leg fills.
   */
  legs?: Array<ExecutionLeg>;

  /**
   * Fill price. `null` for multileg fills, whose price lives only at the leg level.
   * When a null/undefined value is observed, it indicates it does not apply.
   */
  price?: string | null;

  /**
   * Trading symbol. `null` when this is a strategy-level multileg fill whose legs
   * are reported individually in `legs[]`. When a null/undefined value is observed,
   * it indicates it does not apply.
   */
  symbol?: string | null;

  /**
   * Underlying instrument identifier for an option fill. Omitted for a
   * non-derivative fill, when the underlier could not be resolved, or for a multileg
   * fill (per-leg underliers live in `legs[]`). When a null/undefined value is
   * observed, it indicates it does not apply.
   */
  underlying_instrument_id?: string | null;

  /**
   * Type of the underlying instrument, alongside `underlying_instrument_id`. When a
   * null/undefined value is observed, it indicates it does not apply.
   */
  underlying_instrument_type?: V1API.SecurityType | null;

  /**
   * Venue where this fill occurred, as reported by that venue. Distinct from an
   * order's `venue`, which is the routing destination. Codes are not normalized, so
   * the format varies by venue. When a null/undefined value is observed, it
   * indicates that there is no available data.
   */
  venue?: string | null;
}

/**
 * One leg of a strategy-level multileg execution.
 */
export interface ExecutionLeg {
  /**
   * Fill price for this leg.
   */
  price: string;

  /**
   * This leg's ratio quantity within the strategy.
   */
  ratio: string;

  /**
   * Side of this leg's fill.
   */
  side: Side;

  /**
   * Trading symbol for this leg.
   */
  symbol: string;

  /**
   * Instrument identifier for this leg. `null` when the leg's instrument could not
   * be resolved from its reported symbol. When a null/undefined value is observed,
   * it indicates it does not apply.
   */
  instrument_id?: string | null;

  /**
   * Type of security for this leg. `null` when the leg's instrument could not be
   * resolved from its reported symbol. When a null/undefined value is observed, it
   * indicates it does not apply.
   */
  instrument_type?: V1API.SecurityType | null;

  /**
   * Underlying instrument identifier for this leg. `null` when the leg is not an
   * option, or its underlier could not be resolved. When a null/undefined value is
   * observed, it indicates it does not apply.
   */
  underlying_instrument_id?: string | null;

  /**
   * Type of this leg's underlying instrument, alongside `underlying_instrument_id`.
   * When a null/undefined value is observed, it indicates it does not apply.
   */
  underlying_instrument_type?: V1API.SecurityType | null;

  /**
   * Venue where this leg's fill occurred, as reported by that venue. Lives per-leg
   * rather than only at the top level (see [`Execution::venue`]) because a
   * strategy's legs can each fill on a different venue. When a null/undefined value
   * is observed, it indicates that there is no available data.
   */
  venue?: string | null;
}

export type ExecutionList = Array<Execution>;

/**
 * Fees charged to the account, broken out by kind.
 *
 * Amounts are in the instrument's currency, at the full precision the venue
 * reports. Statements round each fill's fee to the cent, so they can differ by a
 * fraction of a cent. A positive amount is charged to the account; a negative
 * amount is a rebate. New kinds of fee are added as new optional fields, and
 * `total` always includes them.
 */
export interface Fees {
  /**
   * Sum of every fee component, including kinds this API version does not break out.
   */
  total: string;

  /**
   * Fee charged by the execution venue. When a null/undefined value is observed, it
   * indicates it does not apply.
   */
  exchange_fee?: string | null;
}

/**
 * Instrument identifier: either an instrument UUID or a symbol (symbol for
 * equities, OSI for options). Non-UUID inputs are resolved server-side.
 */
export type InstrumentIDOrSymbol = string;

/**
 * A single leg in a multileg strategy request.
 */
export interface NewOrderMultilegLegRequest {
  /**
   * Trading symbol (e.g. "AAPL" or OSI symbol for options)
   */
  instrument_id: SecurityIdentifier;

  /**
   * Open or close intent for this leg. Use `OPEN` or `CLOSE`.
   */
  position_intent: RequestPositionEffect;

  /**
   * Positive whole number of contracts this leg trades per strategy unit. The ratios
   * across all legs must be in lowest terms: send 1 and 1, not 2 and 2.
   */
  ratio: string;

  /**
   * Leg side (BUY or SELL).
   */
  side: Side;

  /**
   * Optional client reference for the leg. The order response does not return it.
   */
  id?: string | null;
}

/**
 * Request to submit a new multileg order strategy. Replace the example option
 * symbols with contracts available to trade.
 */
export interface NewOrderMultilegRequest {
  /**
   * Legs that compose the strategy. A strategy has 2 to 4 legs on one underlier and
   * must form a supported strategy.
   */
  legs: Array<NewOrderMultilegLegRequest>;

  /**
   * Type of order. A multileg order accepts `MARKET` or `LIMIT` only.
   */
  order_type: RequestOrderType;

  /**
   * Time in force. `MARKET` orders require `DAY`. `LIMIT` orders accept `DAY` or
   * `GOOD_TILL_CANCEL`.
   */
  time_in_force: RequestTimeInForce;

  /**
   * Optional client-provided unique ID (idempotency). Required to be unique per
   * account.
   */
  id?: string | null;

  /**
   * Net price per strategy unit. Required for `LIMIT` orders. A positive price is a
   * debit, a negative price is a credit, and zero is allowed.
   */
  limit_price?: string | null;

  /**
   * Number of strategy units to trade. The quantity of each leg is `quantity`
   * multiplied by the leg's `ratio`. Defaults to 1.
   */
  quantity?: string;
}

/**
 * One-cancels-other (OCO) order: filling any order cancels the others.
 */
export interface NewOrderOcoRequest {
  /**
   * The linked orders.
   */
  oco: Array<OrderSubmissionRequest>;
}

/**
 * One-triggers-other (OTO) order: the triggered order is submitted once the
 * triggering order fills.
 */
export interface NewOrderOtoRequest {
  /**
   * The order submitted when the triggering order fills.
   */
  triggered: OrderSubmissionRequest;

  /**
   * The order that, once filled, triggers the second order.
   */
  triggering: OrderSubmissionRequest;
}

/**
 * Request to submit a new order
 */
export interface NewOrderRequest {
  /**
   * Type of order
   */
  order_type: RequestOrderType;

  /**
   * Quantity to trade. For COMMON_STOCK: shares (may be fractional if supported).
   * For OPTION (single-leg): contracts (must be an integer)
   */
  quantity: string;

  /**
   * Side of the order
   */
  side: Side;

  /**
   * Time in force
   */
  time_in_force: RequestTimeInForce;

  /**
   * Optional client-provided unique ID (idempotency). Required to be unique per
   * account.
   */
  id?: string | null;

  /**
   * The timestamp when the order should expire (UTC). Required when time_in_force is
   * GOOD_TILL_DATE.
   */
  expires_at?: string | null;

  /**
   * Allow trading outside regular trading hours. Some brokers disallow options
   * outside RTH.
   */
  extended_hours?: boolean | null;

  /**
   * Instrument ID (UUID) or symbol (equity ticker or OSI option symbol). Either
   * `symbol` or `instrument_id` must be provided.
   */
  instrument_id?: InstrumentIDOrSymbol | null;

  /**
   * Limit offset for trailing stop-limit orders (signed)
   */
  limit_offset?: string | null;

  /**
   * Limit price (required for LIMIT and STOP_LIMIT orders)
   */
  limit_price?: string | null;

  /**
   * Optional open/close intent for this order. When omitted, the platform determines
   * the position effect.
   */
  position_intent?: RequestPositionEffect | null;

  /**
   * Stop price (required for STOP and STOP_LIMIT orders)
   */
  stop_price?: string | null;

  /**
   * Optional execution strategy. One of `SOR`, `VWAP`, `TWAP`, or `DMA`. Defaults to
   * `SOR`, the only strategy OTC common-stock orders support. `VWAP` and `TWAP` are
   * supported only on `MARKET` and `LIMIT` orders, and `DMA` only on `LIMIT` orders;
   * all three require `DAY` time-in-force. `VWAP`, `TWAP`, and `DMA` do not support
   * `extended_hours`.
   */
  strategy?: OrderStrategy | null;

  /**
   * Trading symbol. For equities, use the ticker symbol (e.g., "TSLA"). For options,
   * use the OSI symbol (e.g., "TSLA 250117C00190000"). Either `symbol` or
   * `instrument_id` must be provided.
   */
  symbol?: string | null;

  /**
   * Trailing offset amount (required for trailing orders)
   */
  trailing_offset?: string | null;

  /**
   * Trailing offset type (PRICE or PERCENT_BPS)
   */
  trailing_offset_type?: TrailingOffsetType | null;
}

/**
 * One-cancels-other (OCO) order response.
 */
export interface OcoResponse {
  /**
   * The linked orders.
   */
  oco: Array<ContingentOrderResponse>;
}

/**
 * A trading order with its current state and execution details.
 *
 * This is the unified API representation of an order across its lifecycle,
 * combining data from execution reports, order status queries, and parent/child
 * tracking.
 */
export interface Order {
  /**
   * Engine-assigned unique identifier for this order (UUID).
   */
  id: string;

  /**
   * Account placing the order
   */
  account_id: number;

  /**
   * Client-provided identifier echoed back.
   */
  client_order_id: string;

  /**
   * Timestamp when order was created (UTC)
   */
  created_at: string;

  /**
   * Cumulative filled quantity
   */
  filled_quantity: string;

  /**
   * Remaining unfilled quantity
   */
  leaves_quantity: string;

  /**
   * Type of order (MARKET, LIMIT, etc.)
   */
  order_type: OrderType;

  /**
   * Total order quantity. For a multileg order, the number of strategy units.
   */
  quantity: string;

  /**
   * Side of the order (BUY or SELL). Always `BUY` for a multileg order; each leg
   * reports its own side in `legs[]`.
   */
  side: Side;

  /**
   * Current status of the order
   */
  status: OrderStatus;

  /**
   * Time in force instruction
   */
  time_in_force: TimeInForce;

  /**
   * Timestamp of the most recent update (UTC)
   */
  updated_at: string;

  /**
   * Where the order is routed: the `destination` MIC for a `DMA` order, or `ALGO`
   * for any other strategy, including the default `SOR`, where Clear Street chooses
   * the venue. Each execution's `venue` reports where that fill took place.
   */
  venue: string;

  /**
   * Average fill price across all executions. For multileg orders this is the
   * venue's strategy-level average when reported, else the signed net package price
   * derived from the leg averages: net debit positive, net credit negative, zero
   * possible. When a null/undefined value is observed, it indicates that there is no
   * available data.
   */
  average_fill_price?: string | null;

  /**
   * A submitted order, as returned in response to an order request.
   */
  contingent_order?: ContingentOrderResponse;

  /**
   * Contains execution, rejection or cancellation details, if any
   */
  details?: Array<string>;

  /**
   * Effective action from the recorded order classification, with prices for the
   * displayed outcome. NO prices are the cached payout minus the corresponding YES
   * price. The payout defaults to $1 when unavailable from the instrument cache.
   * Existing top-level side and prices retain their YES-based meaning.
   */
  event_contract_view?: EventContractOrder;

  /**
   * Timestamp when the order will expire (UTC). Present when time_in_force is
   * GOOD_TILL_DATE. When a null/undefined value is observed, it indicates it does
   * not apply.
   */
  expires_at?: string | null;

  /**
   * Whether the order is eligible for extended-hours trading.
   */
  extended_hours?: boolean | null;

  /**
   * Fees charged to the account, broken out by kind.
   *
   * Amounts are in the instrument's currency, at the full precision the venue
   * reports. Statements round each fill's fee to the cent, so they can differ by a
   * fraction of a cent. A positive amount is charged to the account; a negative
   * amount is a rebate. New kinds of fee are added as new optional fields, and
   * `total` always includes them.
   */
  fees?: Fees;

  /**
   * Instrument identifier for the traded instrument. `null` when the order is a
   * multileg strategy whose legs are reported individually in `legs[]`. When a
   * null/undefined value is observed, it indicates it does not apply.
   */
  instrument_id?: string | null;

  /**
   * Full name of the instrument. `null` for options, for a multileg strategy whose
   * legs are reported individually in `legs[]`, or when the name is unavailable.
   * When a null/undefined value is observed, it indicates it does not apply.
   */
  instrument_name?: string | null;

  /**
   * Type of security. `null` when the order is a multileg strategy whose legs are
   * reported individually in `legs[]`. When a null/undefined value is observed, it
   * indicates it does not apply.
   */
  instrument_type?: V1API.SecurityType | null;

  /**
   * Individual legs of a multileg strategy order. Omitted for single-leg orders.
   */
  legs?: Array<OrderLeg>;

  /**
   * Limit offset for trailing stop-limit orders (signed) When a null/undefined value
   * is observed, it indicates it does not apply.
   */
  limit_offset?: string | null;

  /**
   * Limit price (for LIMIT and STOP_LIMIT orders) When a null/undefined value is
   * observed, it indicates it does not apply.
   */
  limit_price?: string | null;

  /**
   * Whether the order opens or closes a position, as determined when the order was
   * accepted. A `SELL` that opens a position is a short sale; a `BUY` that closes
   * one covers a short. `null` for a multileg order, whose legs report their own
   * `position_effect`. When a null/undefined value is observed, it indicates it does
   * not apply.
   */
  position_effect?: RequestPositionEffect | null;

  /**
   * Scheduled release time for orders awaiting release. When a null/undefined value
   * is observed, it indicates it does not apply.
   */
  releases_at?: string | null;

  /**
   * Stop price (for STOP and STOP_LIMIT orders) When a null/undefined value is
   * observed, it indicates it does not apply.
   */
  stop_price?: string | null;

  /**
   * The execution strategy the order was submitted with, if any.
   */
  strategy?: Order.Strategy;

  /**
   * Trading symbol. `null` when the order is a multileg strategy whose legs are
   * reported individually in `legs[]`. When a null/undefined value is observed, it
   * indicates it does not apply.
   */
  symbol?: string | null;

  /**
   * Current trailing limit price computed by the trailing strategy When a
   * null/undefined value is observed, it indicates it does not apply.
   */
  trailing_limit_px?: string | null;

  /**
   * Trailing offset amount for trailing orders When a null/undefined value is
   * observed, it indicates it does not apply.
   */
  trailing_offset?: string | null;

  /**
   * Trailing offset type for trailing orders When a null/undefined value is
   * observed, it indicates it does not apply.
   */
  trailing_offset_type?: TrailingOffsetType | null;

  /**
   * Current trailing stop price computed by the trailing strategy When a
   * null/undefined value is observed, it indicates it does not apply.
   */
  trailing_stop_px?: string | null;

  /**
   * Trailing watermark price for trailing orders. Strategy-computed, so it is absent
   * on the order-submission acknowledgement and only appears once fetched via the
   * order fetch or list endpoints. When a null/undefined value is observed, it
   * indicates it does not apply.
   */
  trailing_watermark_px?: string | null;

  /**
   * Trailing watermark timestamp for trailing orders. Strategy-computed, so it is
   * absent on the order-submission acknowledgement and only appears once fetched via
   * the order fetch or list endpoints. When a null/undefined value is observed, it
   * indicates it does not apply.
   */
  trailing_watermark_ts?: string | null;

  /**
   * Instrument ID of the option's underlying instrument. Populated only for options
   * orders. A `null` means one of three things: the order is not an option, so the
   * field does not apply; the order is an option whose underlier has not yet been
   * resolved; or the order is a multileg strategy, whose legs report their own
   * underliers in `legs[]`. When a null/undefined value is observed, it indicates it
   * does not apply.
   */
  underlying_instrument_id?: string | null;

  /**
   * Type of the underlying instrument, alongside `underlying_instrument_id`. When a
   * null/undefined value is observed, it indicates it does not apply.
   */
  underlying_instrument_type?: V1API.SecurityType | null;
}

export namespace Order {
  /**
   * The execution strategy the order was submitted with, if any.
   */
  export interface Strategy {
    /**
     * Execution strategy type.
     */
    type: 'SOR' | 'VWAP' | 'TWAP' | 'DMA';

    /**
     * Venue code the order is routed to. DMA only.
     */
    destination?: string;

    /**
     * UTC timestamp (RFC 3339) at which execution ends.
     */
    end_at?: string;

    /**
     * UTC timestamp (RFC 3339) at which execution begins.
     */
    start_at?: string;

    [k: string]: unknown;
  }
}

/**
 * One leg of a multileg strategy order.
 */
export interface OrderLeg {
  /**
   * This leg's ratio quantity within the strategy.
   */
  ratio: string;

  /**
   * Side of this leg (BUY or SELL).
   */
  side: Side;

  /**
   * Average fill price for this leg across its executions, as reported by the venue.
   * `null` when the leg has no fills (no data), not `0`. When a null/undefined value
   * is observed, it indicates that there is no available data.
   */
  average_fill_price?: string | null;

  /**
   * Instrument identifier for this leg. `null` when the leg's instrument could not
   * be resolved. When a null/undefined value is observed, it indicates it does not
   * apply.
   */
  instrument_id?: string | null;

  /**
   * Full name of this leg's instrument. `null` for option legs or when unavailable.
   * When a null/undefined value is observed, it indicates it does not apply.
   */
  instrument_name?: string | null;

  /**
   * Type of security for this leg. `null` when the leg's instrument could not be
   * resolved. When a null/undefined value is observed, it indicates it does not
   * apply.
   */
  instrument_type?: V1API.SecurityType | null;

  /**
   * Client-attested open/close intent for this leg. When a null/undefined value is
   * observed, it indicates it does not apply.
   */
  position_effect?: RequestPositionEffect | null;

  /**
   * Trading symbol for this leg. `null` when the leg's instrument could not be
   * resolved. When a null/undefined value is observed, it indicates it does not
   * apply.
   */
  symbol?: string | null;

  /**
   * Instrument ID of this leg's underlying instrument. Populated only for option
   * legs. When a null/undefined value is observed, it indicates it does not apply.
   */
  underlying_instrument_id?: string | null;

  /**
   * Type of this leg's underlying instrument, alongside `underlying_instrument_id`.
   * When a null/undefined value is observed, it indicates it does not apply.
   */
  underlying_instrument_type?: V1API.SecurityType | null;
}

export type OrderList = Array<Order>;

/**
 * The projected impact of an order, as if it were submitted and fully filled.
 */
export interface OrderPreview {
  /**
   * The account the order was previewed for.
   */
  account_id: number;

  /**
   * Monetary size of the previewed order.
   */
  amount: OrderPreviewAmount;

  /**
   * Buying power before and after the order.
   */
  buying_power: OrderPreviewDelta;

  /**
   * Currency for all monetary values.
   */
  currency: string;

  /**
   * Account equity before and after the order.
   */
  equity: OrderPreviewDelta;

  /**
   * Risk-check errors that would prevent the order from being accepted. Empty when
   * the order would pass every pre-trade risk check.
   */
  errors: Array<OrderPreviewError>;

  /**
   * Margin requirements and excess before and after the order.
   */
  margin_details: OrderPreviewMarginDetails;

  /**
   * Positions in the traded instruments before and after the order.
   */
  positions: Array<OrderPreviewPosition>;
}

/**
 * Monetary size of the previewed order.
 */
export interface OrderPreviewAmount {
  /**
   * Total cash impact of the order before estimated fees and commissions. For a
   * sale, what its fills receive.
   */
  gross_amount: string;

  /**
   * Total cash impact of the order after estimated fees and commissions:
   * `gross_amount` with `fees.total` applied. For an order that receives cash, a
   * negative value means its estimated fees exceed what it receives.
   */
  net_amount: string;

  /**
   * Fees charged to the account, broken out by kind.
   *
   * Amounts are in the instrument's currency, at the full precision the venue
   * reports. Statements round each fill's fee to the cent, so they can differ by a
   * fraction of a cent. A positive amount is charged to the account; a negative
   * amount is a rebate. New kinds of fee are added as new optional fields, and
   * `total` always includes them.
   */
  fees?: Fees;
}

/**
 * Before/after values for one metric, as if the previewed order fully filled.
 */
export interface OrderPreviewDelta {
  /**
   * The value with the previewed order also fully filled.
   */
  after: string;

  /**
   * The value before the order, as the risk engine evaluates it: the account's open
   * orders are projected as filled.
   */
  before: string;

  /**
   * The previewed order's isolated impact: `after - before`.
   */
  change: string;
}

/**
 * One requested order's entry in the batch response.
 */
export type OrderPreviewEntry = OrderPreviewEntry.UnionMember0 | OrderPreviewEntry.UnionMember1;

export namespace OrderPreviewEntry {
  /**
   * The order was previewed successfully.
   */
  export interface UnionMember0 {
    /**
     * The projected impact of the order.
     */
    preview: OrdersAPI.OrderPreview;

    /**
     * The client-provided `id` of the order this entry belongs to, echoed from the
     * request. Always present when the request contains more than one order, since ids
     * are required there.
     */
    id?: string | null;
  }

  /**
   * The order could not be previewed. Shaped exactly like the top-level `error`
   * object on rejected submissions.
   */
  export interface UnionMember1 {
    /**
     * Why this order's preview failed.
     */
    error: Shared.APIError;

    /**
     * The client-provided `id` of the order this entry belongs to, echoed from the
     * request. Always present when the request contains more than one order, since ids
     * are required there.
     */
    id?: string | null;
  }
}

export type OrderPreviewEntryList = Array<OrderPreviewEntry>;

/**
 * One pre-trade risk-check error the order would trigger, shaped like the
 * violation entries in `ApiError.details[]` on rejected submissions.
 */
export interface OrderPreviewError {
  /**
   * Human-readable description of the error.
   */
  description: string;

  /**
   * Structured details for the error (stringified values), e.g. required and
   * available amounts, and `leg_index`/`leg_symbol` for multileg leg errors.
   */
  metadata: { [key: string]: string };

  /**
   * Stable error code.
   */
  type: string;
}

/**
 * Margin requirements and excess before and after the previewed order.
 */
export interface OrderPreviewMarginDetails {
  /**
   * Initial margin excess.
   */
  initial_margin_excess: OrderPreviewDelta;

  /**
   * Initial margin requirement.
   */
  initial_margin_requirement: OrderPreviewDelta;

  /**
   * Maintenance margin excess.
   */
  maintenance_margin_excess: OrderPreviewDelta;

  /**
   * Maintenance margin requirement.
   */
  maintenance_margin_requirement: OrderPreviewDelta;

  /**
   * Overnight margin excess.
   */
  overnight_margin_excess: OrderPreviewDelta;

  /**
   * Overnight margin requirement.
   */
  overnight_margin_requirement: OrderPreviewDelta;
}

/**
 * Either a successful preview or the error that prevented one, for a single order
 * in the batch.
 */
export type OrderPreviewOutcome = OrderPreviewOutcome.Preview | OrderPreviewOutcome.Error;

export namespace OrderPreviewOutcome {
  /**
   * The order was previewed successfully.
   */
  export interface Preview {
    /**
     * The projected impact of the order.
     */
    preview: OrdersAPI.OrderPreview;
  }

  /**
   * The order could not be previewed. Shaped exactly like the top-level `error`
   * object on rejected submissions.
   */
  export interface Error {
    /**
     * Why this order's preview failed.
     */
    error: Shared.APIError;
  }
}

/**
 * One instrument's position before and after the previewed order. Only the traded
 * instruments appear; cash effects are carried by the monetary fields.
 */
export interface OrderPreviewPosition {
  /**
   * The instrument's identifier.
   */
  instrument_id: string;

  /**
   * Net position quantity before and after the order.
   */
  quantity: OrderPreviewDelta;

  /**
   * The instrument's symbol.
   */
  symbol: string;
}

/**
 * Order status
 */
export type OrderStatus =
  | 'PENDING_NEW'
  | 'QUEUED'
  | 'PENDING_TRIGGER'
  | 'NEW'
  | 'PARTIALLY_FILLED'
  | 'FILLED'
  | 'CANCELED'
  | 'REJECTED'
  | 'EXPIRED'
  | 'PENDING_CANCEL'
  | 'PENDING_REPLACE'
  | 'REPLACED'
  | 'DONE_FOR_DAY'
  | 'STOPPED'
  | 'SUSPENDED'
  | 'CALCULATED'
  | 'OTHER';

/**
 * Optional execution strategy controlling how the order is worked in the market.
 * Omit to use standard routing. One of `SOR`, `VWAP`, `TWAP`, or `DMA`.
 */
export type OrderStrategy =
  | OrderStrategy.Type
  | OrderStrategy.UnionMember1
  | OrderStrategy.UnionMember2
  | OrderStrategy.UnionMember3;

export namespace OrderStrategy {
  /**
   * Smart Order Router. Routes the order to the best available venue(s).
   */
  export interface Type {
    /**
     * Execution strategy type.
     */
    type: 'SOR';
  }

  /**
   * Volume-Weighted Average Price. Works the order to track the volume-weighted
   * average price over the execution window.
   */
  export interface UnionMember1 {
    /**
     * Execution strategy type.
     */
    type: 'VWAP';

    /**
     * UTC timestamp (RFC 3339) by which to finish working the order. Defaults to
     * market close.
     */
    end_at?: string;

    /**
     * UTC timestamp (RFC 3339) at which to begin working the order. Defaults to the
     * time the order is received.
     */
    start_at?: string;
  }

  /**
   * Time-Weighted Average Price. Spreads execution evenly across the execution
   * window.
   */
  export interface UnionMember2 {
    /**
     * Execution strategy type.
     */
    type: 'TWAP';

    /**
     * UTC timestamp (RFC 3339) by which to finish working the order. Defaults to
     * market close.
     */
    end_at?: string;

    /**
     * UTC timestamp (RFC 3339) at which to begin working the order. Defaults to the
     * time the order is received.
     */
    start_at?: string;
  }

  /**
   * Direct Market Access. Routes the order straight to the named venue.
   */
  export interface UnionMember3 {
    /**
     * Venue code the order is routed to.
     */
    destination: string;

    /**
     * Execution strategy type.
     */
    type: 'DMA';
  }
}

/**
 * Request to submit an order.
 */
export type OrderSubmissionRequest =
  | NewOrderMultilegRequest
  | NewOrderRequest
  | NewOrderOtoRequest
  | NewOrderOcoRequest;

/**
 * Order type
 */
export type OrderType =
  | 'MARKET'
  | 'LIMIT'
  | 'STOP'
  | 'STOP_LIMIT'
  | 'TRAILING_STOP'
  | 'TRAILING_STOP_LIMIT'
  | 'OTHER';

/**
 * One-triggers-other (OTO) order response.
 */
export interface OtoResponse {
  /**
   * The order submitted when the triggering order fills.
   */
  triggered: ContingentOrderResponse;

  /**
   * The order that, once filled, triggers the second order.
   */
  triggering: ContingentOrderResponse;
}

/**
 * Request to replace (modify) an existing order
 *
 * At least one field must be provided.
 *
 * A multileg replacement accepts only `quantity` and `limit_price`. Setting any
 * other replace field returns HTTP 400. The engine rejects a multileg replacement
 * until the leg fills match the strategy ratios.
 */
export interface ReplaceOrderRequest {
  /**
   * New limit offset for trailing stop-limit orders (signed)
   */
  limit_offset?: string | null;

  /**
   * New limit price for the order
   */
  limit_price?: string | null;

  /**
   * New quantity for the order
   */
  quantity?: string | null;

  /**
   * New stop price for the order
   */
  stop_price?: string | null;

  /**
   * New trailing offset for trailing orders
   */
  trailing_offset?: string | null;

  /**
   * New trailing offset type (PRICE or BPS)
   */
  trailing_offset_type?: TrailingOffsetType | null;
}

/**
 * Strict order-type enum for order submission/replacement requests.
 */
export type RequestOrderType =
  | 'MARKET'
  | 'LIMIT'
  | 'STOP'
  | 'STOP_LIMIT'
  | 'TRAILING_STOP'
  | 'TRAILING_STOP_LIMIT';

/**
 * Client-attested open/close intent for an order.
 */
export type RequestPositionEffect = 'OPEN' | 'CLOSE';

/**
 * Strict time-in-force enum for order submission requests.
 */
export type RequestTimeInForce =
  | 'DAY'
  | 'GOOD_TILL_CANCEL'
  | 'IMMEDIATE_OR_CANCEL'
  | 'FILL_OR_KILL'
  | 'GOOD_TILL_DATE'
  | 'AT_OPEN'
  | 'AT_CLOSE';

/**
 * Trading symbol (e.g. "AAPL" or OSI symbol for options)
 */
export type SecurityIdentifier = string;

/**
 * Side of the order (BUY or SELL).
 */
export type Side = 'BUY' | 'SELL';

/**
 * Time in force
 */
export type TimeInForce =
  | 'DAY'
  | 'GOOD_TILL_CANCEL'
  | 'IMMEDIATE_OR_CANCEL'
  | 'FILL_OR_KILL'
  | 'GOOD_TILL_DATE'
  | 'AT_OPEN'
  | 'AT_CLOSE'
  | 'OTHER';

/**
 * Trailing offset type for trailing stop orders.
 */
export type TrailingOffsetType = 'PRICE' | 'BPS';

export interface OrderCancelAllOpenOrdersResponse extends Shared.BaseResponse {
  data: OrderList;
}

export interface OrderCancelOpenOrderResponse extends Shared.BaseResponse {
  /**
   * A trading order with its current state and execution details.
   *
   * This is the unified API representation of an order across its lifecycle,
   * combining data from execution reports, order status queries, and parent/child
   * tracking.
   */
  data: Order;
}

export interface OrderGetExecutionsResponse extends Shared.BaseResponse {
  data: ExecutionList;
}

export interface OrderGetOrderByIDResponse extends Shared.BaseResponse {
  /**
   * A trading order with its current state and execution details.
   *
   * This is the unified API representation of an order across its lifecycle,
   * combining data from execution reports, order status queries, and parent/child
   * tracking.
   */
  data: Order;
}

export interface OrderGetOrdersResponse extends Shared.BaseResponse {
  data: OrderList;
}

export interface OrderPreviewOrdersResponse extends Shared.BaseResponse {
  data: OrderPreviewEntryList;
}

export interface OrderReplaceOrderResponse extends Shared.BaseResponse {
  /**
   * A trading order with its current state and execution details.
   *
   * This is the unified API representation of an order across its lifecycle,
   * combining data from execution reports, order status queries, and parent/child
   * tracking.
   */
  data: Order;
}

export interface OrderSubmitOrdersResponse extends Shared.BaseResponse {
  data: OrderList;
}

export interface OrderCancelAllOpenOrdersParams {
  /**
   * Comma-separated instrument IDs (UUID) or symbols (equity tickers or OSI option
   * symbols).
   */
  instrument_ids?: Array<InstrumentIDOrSymbol>;

  /**
   * Filter by instrument type (e.g., COMMON_STOCK, OPTION)
   */
  instrument_type?: 'COMMON_STOCK' | 'INDEX' | 'OPTION' | 'CASH' | 'EVENT_CONTRACT';

  /**
   * Filter by order side (BUY or SELL)
   */
  side?: 'BUY' | 'SELL';

  /**
   * Filter by order type (e.g., MARKET, LIMIT)
   */
  type?: 'MARKET' | 'LIMIT' | 'STOP' | 'STOP_LIMIT' | 'TRAILING_STOP' | 'TRAILING_STOP_LIMIT' | 'OTHER';
}

export interface OrderCancelOpenOrderParams {
  /**
   * Account identifier
   */
  account_id: number;
}

export interface OrderGetExecutionsParams {
  /**
   * The start date and time for the query range, inclusive (ISO 8601 format)
   */
  from?: string;

  /**
   * Comma-separated instrument identifiers (UUIDs) or symbols (e.g. `AAPL`) to
   * filter by. When provided, only executions for any of the listed instruments are
   * returned.
   */
  instrument_ids?: Array<string>;

  /**
   * Comma-separated order IDs to filter by. When provided, only executions belonging
   * to an order in this set are returned.
   */
  order_ids?: Array<string>;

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

  /**
   * Comma-separated instrument IDs (UUID) or symbols (equity tickers or OSI option
   * symbols). Matches option fills whose resolved underlier is any of the given
   * instruments.
   */
  underlying_instrument_ids?: Array<string>;
}

export interface OrderGetOrderByIDParams {
  /**
   * Account identifier
   */
  account_id: number;
}

export interface OrderGetOrdersParams {
  /**
   * The start date and time for the query range, inclusive (ISO 8601 format)
   */
  from?: string;

  /**
   * Comma-separated instrument IDs (UUID) or symbols (equity tickers or OSI option
   * symbols).
   */
  instrument_ids?: Array<InstrumentIDOrSymbol>;

  /**
   * Instrument type filter (e.g., COMMON_STOCK, OPTION)
   */
  instrument_type?: 'COMMON_STOCK' | 'INDEX' | 'OPTION' | 'CASH' | 'EVENT_CONTRACT';

  /**
   * Filter by whether the order is a multileg strategy. Omitted returns all orders;
   * true returns only multileg orders; false excludes them.
   */
  is_multi_leg?: boolean;

  /**
   * Comma-separated list of order identifiers. Each value may be an order's `id` or
   * its `client_order_id`; only orders matching one of the given identifiers are
   * returned.
   */
  order_ids?: Array<string>;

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
   * Comma-separated order statuses to filter by
   */
  status?: Array<
    | 'PENDING_NEW'
    | 'QUEUED'
    | 'PENDING_TRIGGER'
    | 'NEW'
    | 'PARTIALLY_FILLED'
    | 'FILLED'
    | 'CANCELED'
    | 'REJECTED'
    | 'EXPIRED'
    | 'PENDING_CANCEL'
    | 'PENDING_REPLACE'
    | 'REPLACED'
    | 'DONE_FOR_DAY'
    | 'STOPPED'
    | 'SUSPENDED'
    | 'CALCULATED'
    | 'OTHER'
  >;

  /**
   * Filter by symbol
   */
  symbol?: string;

  /**
   * The end date and time for the query range, inclusive (ISO 8601 format)
   */
  to?: string;

  /**
   * Comma-separated instrument IDs (UUID) or symbols (equity tickers or OSI option
   * symbols). Matches options orders whose resolved underlier is any of the given
   * instruments.
   */
  underlying_instrument_ids?: Array<InstrumentIDOrSymbol>;

  updated_at?: OrderGetOrdersParams.UpdatedAt;
}

export namespace OrderGetOrdersParams {
  export interface UpdatedAt {
    /**
     * Return only rows where `updated_at` is strictly after the given value. A bare
     * `YYYY-MM-DD` date expands to the end of that day (UTC), so this matches from the
     * start of the following day. See
     * [Range filters](https://docs.clearstreet.com/guides/api-fundamentals#range-filters)
     * for accepted formats, bare-date expansion, and combining bounds. Returns 400 if
     * the resulting range is inverted.
     */
    gt?: string;

    /**
     * Return only rows where `updated_at` is on or after the given value. A bare
     * `YYYY-MM-DD` date expands to the start of that day (UTC). See
     * [Range filters](https://docs.clearstreet.com/guides/api-fundamentals#range-filters)
     * for accepted formats, bare-date expansion, and combining bounds. Returns 400 if
     * the resulting range is inverted.
     */
    gte?: string;

    /**
     * Return only rows where `updated_at` is strictly before the given value. A bare
     * `YYYY-MM-DD` date expands to the start of that day (UTC). See
     * [Range filters](https://docs.clearstreet.com/guides/api-fundamentals#range-filters)
     * for accepted formats, bare-date expansion, and combining bounds. Returns 400 if
     * the resulting range is inverted.
     */
    lt?: string;

    /**
     * Return only rows where `updated_at` is on or before the given value. A bare
     * `YYYY-MM-DD` date expands to the end of that day (UTC), so this matches through
     * the end of that day. See
     * [Range filters](https://docs.clearstreet.com/guides/api-fundamentals#range-filters)
     * for accepted formats, bare-date expansion, and combining bounds. Returns 400 if
     * the resulting range is inverted.
     */
    lte?: string;
  }
}

export interface OrderPreviewOrdersParams {
  preview: Array<OrderSubmissionRequest>;
}

export interface OrderReplaceOrderParams {
  /**
   * Path param: Account identifier
   */
  account_id: number;

  /**
   * Body param: New limit offset for trailing stop-limit orders (signed)
   */
  limit_offset?: string | null;

  /**
   * Body param: New limit price for the order
   */
  limit_price?: string | null;

  /**
   * Body param: New quantity for the order
   */
  quantity?: string | null;

  /**
   * Body param: New stop price for the order
   */
  stop_price?: string | null;

  /**
   * Body param: New trailing offset for trailing orders
   */
  trailing_offset?: string | null;

  /**
   * Body param: New trailing offset type (PRICE or BPS)
   */
  trailing_offset_type?: TrailingOffsetType | null;
}

export interface OrderSubmitOrdersParams {
  orders: Array<OrderSubmissionRequest>;
}

export declare namespace Orders {
  export {
    type ContingentOrderResponse as ContingentOrderResponse,
    type EventContractExecution as EventContractExecution,
    type EventContractOrder as EventContractOrder,
    type EventContractSide as EventContractSide,
    type Execution as Execution,
    type ExecutionLeg as ExecutionLeg,
    type ExecutionList as ExecutionList,
    type Fees as Fees,
    type InstrumentIDOrSymbol as InstrumentIDOrSymbol,
    type NewOrderMultilegLegRequest as NewOrderMultilegLegRequest,
    type NewOrderMultilegRequest as NewOrderMultilegRequest,
    type NewOrderOcoRequest as NewOrderOcoRequest,
    type NewOrderOtoRequest as NewOrderOtoRequest,
    type NewOrderRequest as NewOrderRequest,
    type OcoResponse as OcoResponse,
    type Order as Order,
    type OrderLeg as OrderLeg,
    type OrderList as OrderList,
    type OrderPreview as OrderPreview,
    type OrderPreviewAmount as OrderPreviewAmount,
    type OrderPreviewDelta as OrderPreviewDelta,
    type OrderPreviewEntry as OrderPreviewEntry,
    type OrderPreviewEntryList as OrderPreviewEntryList,
    type OrderPreviewError as OrderPreviewError,
    type OrderPreviewMarginDetails as OrderPreviewMarginDetails,
    type OrderPreviewOutcome as OrderPreviewOutcome,
    type OrderPreviewPosition as OrderPreviewPosition,
    type OrderStatus as OrderStatus,
    type OrderStrategy as OrderStrategy,
    type OrderSubmissionRequest as OrderSubmissionRequest,
    type OrderType as OrderType,
    type OtoResponse as OtoResponse,
    type ReplaceOrderRequest as ReplaceOrderRequest,
    type RequestOrderType as RequestOrderType,
    type RequestPositionEffect as RequestPositionEffect,
    type RequestTimeInForce as RequestTimeInForce,
    type SecurityIdentifier as SecurityIdentifier,
    type Side as Side,
    type TimeInForce as TimeInForce,
    type TrailingOffsetType as TrailingOffsetType,
    type OrderCancelAllOpenOrdersResponse as OrderCancelAllOpenOrdersResponse,
    type OrderCancelOpenOrderResponse as OrderCancelOpenOrderResponse,
    type OrderGetExecutionsResponse as OrderGetExecutionsResponse,
    type OrderGetOrderByIDResponse as OrderGetOrderByIDResponse,
    type OrderGetOrdersResponse as OrderGetOrdersResponse,
    type OrderPreviewOrdersResponse as OrderPreviewOrdersResponse,
    type OrderReplaceOrderResponse as OrderReplaceOrderResponse,
    type OrderSubmitOrdersResponse as OrderSubmitOrdersResponse,
    type OrderCancelAllOpenOrdersParams as OrderCancelAllOpenOrdersParams,
    type OrderCancelOpenOrderParams as OrderCancelOpenOrderParams,
    type OrderGetExecutionsParams as OrderGetExecutionsParams,
    type OrderGetOrderByIDParams as OrderGetOrderByIDParams,
    type OrderGetOrdersParams as OrderGetOrdersParams,
    type OrderPreviewOrdersParams as OrderPreviewOrdersParams,
    type OrderReplaceOrderParams as OrderReplaceOrderParams,
    type OrderSubmitOrdersParams as OrderSubmitOrdersParams,
  };
}
