// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as OmniAIAPI from './omni-ai';
import * as OrdersAPI from '../orders';
import * as ScreenerAPI from '../screener';
import * as EntitlementsAPI from './entitlements';
import {
  CreateEntitlementsRequest,
  DeleteEntitlementResponse,
  EntitlementAgreementResource,
  EntitlementAgreementResourceList,
  EntitlementCreateEntitlementsParams,
  EntitlementCreateEntitlementsResponse,
  EntitlementDeleteEntitlementResponse,
  EntitlementGetEntitlementAgreementsResponse,
  EntitlementGetEntitlementStatusParams,
  EntitlementGetEntitlementStatusResponse,
  EntitlementGetEntitlementsParams,
  EntitlementGetEntitlementsResponse,
  EntitlementOptOutEntitlementsParams,
  EntitlementOptOutEntitlementsResponse,
  EntitlementResource,
  EntitlementResourceList,
  EntitlementStatusResource,
  EntitlementStatusResourceList,
  Entitlements,
  OptOutEntitlementsRequest,
} from './entitlements';
import * as MessagesAPI from './messages';
import {
  CreateFeedbackRequest,
  CreateFeedbackResponse,
  MessageGetMessageByIDParams,
  MessageGetMessageByIDResponse,
  MessageSubmitFeedbackParams,
  MessageSubmitFeedbackResponse,
  Messages,
} from './messages';
import * as ResponsesAPI from './responses';
import {
  CancelResponsePayload,
  ErrorStatus,
  Response,
  ResponseCancelResponseParams,
  ResponseCancelResponseResponse,
  ResponseContent,
  ResponseContentPart,
  ResponseGetResponseByIDParams,
  ResponseGetResponseByIDResponse,
  ResponseStatus,
  Responses,
} from './responses';
import * as ThreadsAPI from './threads';
import {
  ContextItem,
  ConversationMode,
  CreateMessageRequest,
  CreateMessageResponse,
  CreateThreadRequest,
  CreateThreadResponse,
  DeepInsightsTarget,
  DeepInsightsTargetType,
  Message,
  MessageContent,
  MessageContentPart,
  MessageList,
  MessageOutcome,
  MessageRole,
  Thread,
  ThreadCreateMessageParams,
  ThreadCreateMessageResponse,
  ThreadCreateThreadParams,
  ThreadCreateThreadResponse,
  ThreadGetMessagesParams,
  ThreadGetMessagesResponse,
  ThreadGetThreadByIDParams,
  ThreadGetThreadByIDResponse,
  ThreadGetThreadResponseParams,
  ThreadGetThreadResponseResponse,
  ThreadGetThreadsParams,
  ThreadGetThreadsResponse,
  ThreadList,
  Threads,
  TurnContext,
} from './threads';

export class OmniAI extends APIResource {
  entitlements: EntitlementsAPI.Entitlements = new EntitlementsAPI.Entitlements(this._client);
  messages: MessagesAPI.Messages = new MessagesAPI.Messages(this._client);
  responses: ResponsesAPI.Responses = new ResponsesAPI.Responses(this._client);
  threads: ThreadsAPI.Threads = new ThreadsAPI.Threads(this._client);
}

/**
 * Button metadata shared by chart and suggested-actions payloads.
 */
export interface ActionButton {
  /**
   * Stable button identifier within the content part.
   */
  buttonId: string;

  /**
   * User-visible label.
   */
  label: string;

  /**
   * Interaction-tracking identity. Absent on messages created before tracking. When
   * a null/undefined value is observed, it indicates that there is no available
   * data.
   */
  itemId?: string | null;

  /**
   * Follow-up prompt to submit as the next user message. When a null/undefined value
   * is observed, it indicates it does not apply.
   */
  prompt?: PromptButtonAction | null;

  /**
   * Structured action in the same message to execute on click. When a null/undefined
   * value is observed, it indicates it does not apply.
   */
  structuredAction?: StructuredActionButtonAction | null;
}

/**
 * Capability allowlist for structured actions.
 *
 * Clients declare which capabilities they support when starting a run. Omni AI
 * will only emit structured actions that match the declared capabilities.
 */
export type Capability =
  | 'PREFILL_ORDER'
  | 'OPEN_CHART'
  | 'OPEN_SCREENER'
  | 'OPEN_ENTITLEMENT_CONSENT'
  | 'PREFILL_MULTILEG_ORDER'
  | 'RENDER_UI';

/**
 * Typed chart payload rendered inline in assistant content.
 */
export interface ChartPayload {
  /**
   * Stable chart identifier scoped to the content part.
   */
  chartId: string;

  /**
   * Whether the current user clicked this chart.
   */
  clicked: boolean;

  /**
   * Buttons associated with this chart.
   */
  actionButtons?: Array<ActionButton>;

  /**
   * Explicit series-driven chart definition. When a null/undefined value is
   * observed, it indicates it does not apply.
   */
  dataChart?: DataChart | null;

  /**
   * Interaction-tracking identity. Absent on messages created before tracking. When
   * a null/undefined value is observed, it indicates that there is no available
   * data.
   */
  itemId?: string | null;
}

/**
 * Single chart coordinate.
 */
export interface ChartPoint {
  x: string;

  y: number;
}

/**
 * Named data series within a chart.
 */
export interface ChartSeries {
  name: string;

  points?: Array<ChartPoint>;
}

/**
 * Chart payload content part.
 */
export interface ContentPartChartPayload {
  /**
   * Typed chart payload rendered inline in assistant content.
   */
  payload: ChartPayload;
}

/**
 * Escape-hatch custom payload content part.
 */
export interface ContentPartCustomPayload {
  payload: unknown;
}

/**
 * Structured action content part.
 */
export interface ContentPartStructuredActionPayload {
  /**
   * Structured actions that Omni AI can return to clients.
   *
   * These actions provide machine-readable instructions for the client to execute,
   * such as prefilling an order ticket, opening a chart, or navigating to a route.
   */
  action: StructuredAction;

  action_id: string;

  /**
   * Whether the current user clicked this action.
   */
  clicked: boolean;

  /**
   * IDs of nested items clicked by the current user.
   */
  clicked_item_ids?: Array<string>;

  /**
   * Interaction-tracking identity. Absent on messages created before tracking. When
   * a null/undefined value is observed, it indicates that there is no available
   * data.
   */
  item_id?: string | null;
}

/**
 * Suggested actions payload content part.
 */
export interface ContentPartSuggestedActionsPayload {
  /**
   * Suggested follow-up buttons rendered at the end of an assistant message.
   */
  payload: SuggestedActionsPayload;
}

/**
 * Text content part.
 */
export interface ContentPartTextPayload {
  text: string;
}

/**
 * Thinking content part shown on dynamic response polling.
 */
export interface ContentPartThinkingPayload {
  thoughts: Array<string>;
}

/**
 * Model-composed UI content part. Present only when the turn declared `RENDER_UI`.
 */
export interface ContentPartUiPayload {
  /**
   * Model-composed UI, built only from Omni's built-in component catalog.
   *
   * Omni composes a UI in the background after the response is saved, so a UI can be
   * `pending` when you first read the message. Read the message again until no `ui`
   * part is `pending`.
   */
  payload: UiPayload;
}

/**
 * Chart represented by explicit data series.
 */
export interface DataChart {
  series?: Array<ChartSeries>;
}

/**
 * Stable entitlement agreement family key.
 */
export type EntitlementAgreementKey = 'omni_account_data_access';

/**
 * Stable entitlement code granted by an agreement.
 */
export type EntitlementCode = 'omni.account_data';

/**
 * Action to open a chart for a symbol.
 */
export interface OpenChartAction {
  /**
   * Trading symbol to chart
   */
  symbol: string;

  /**
   * Additional chart configuration (indicators, overlays, etc.) When a
   * null/undefined value is observed, it indicates it does not apply.
   */
  extras?: unknown;

  /**
   * Interaction-tracking identity. Absent on messages created before tracking. When
   * a null/undefined value is observed, it indicates that there is no available
   * data.
   */
  item_id?: string | null;

  /**
   * Chart timeframe (e.g., "1D", "1W", "1M", "3M", "1Y", "5Y") When a null/undefined
   * value is observed, it indicates it does not apply.
   */
  timeframe?: string | null;
}

/**
 * Action to open entitlement consent flow for one or more accounts.
 */
export interface OpenEntitlementConsentAction {
  account_ids: Array<number>;

  /**
   * Stable entitlement agreement family key.
   */
  agreement_key: EntitlementAgreementKey;

  entitlement_codes: Array<EntitlementCode>;

  reason: string;

  /**
   * Interaction-tracking identity. Absent on messages created before tracking. When
   * a null/undefined value is observed, it indicates that there is no available
   * data.
   */
  item_id?: string | null;
}

/**
 * Action to open a stock screener with filters.
 *
 * `filters`, `sorts` and `columns` use the same shapes as the
 * `POST /saved-screeners` request body, so a client can save the screener the user
 * is looking at by forwarding them unchanged.
 */
export interface OpenScreenerAction {
  /**
   * Filter criteria for the screener.
   */
  filters: Array<ScreenerAPI.SearchFilter>;

  /**
   * Optional field/column selection for screener results. Absent means the default
   * column set. When a null/undefined value is observed, it indicates it does not
   * apply.
   */
  columns?: Array<ScreenerAPI.FieldRef> | null;

  /**
   * Interaction-tracking identity. Absent on messages created before tracking. When
   * a null/undefined value is observed, it indicates that there is no available
   * data.
   */
  item_id?: string | null;

  /**
   * Optional page size. When a null/undefined value is observed, it indicates it
   * does not apply.
   */
  page_size?: number | null;

  /**
   * Optional sort specification. Absent means the screener's default order. When a
   * null/undefined value is observed, it indicates it does not apply.
   */
  sorts?: Array<ScreenerAPI.SortSpec> | null;
}

/**
 * Cancel-order prefill action.
 */
export interface PrefillCancelOrderAction {
  /**
   * Orders to cancel using the same identifiers required by the cancel-order API.
   */
  orders: Array<PrefillCancelOrderRequest>;
}

/**
 * Request to cancel an existing order
 *
 * Note: In the API, order cancellation is done via DELETE request without a body.
 * The order_id and account_id come from the URL path parameters.
 */
export interface PrefillCancelOrderRequest {
  /**
   * Account ID (from path parameter)
   */
  account_id: number;

  /**
   * Order ID to cancel (from path parameter)
   */
  order_id: string;

  /**
   * Interaction-tracking identity. Absent on messages created before tracking. When
   * a null/undefined value is observed, it indicates that there is no available
   * data.
   */
  item_id?: string | null;
}

/**
 * Modify-order prefill action.
 */
export interface PrefillModifyOrderAction {
  /**
   * Modification targets and deltas needed to construct replace-order API requests.
   */
  orders: Array<PrefillModifyOrderRequest>;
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
export interface PrefillModifyOrderRequest {
  /**
   * Account ID that owns the order.
   */
  account_id?: number;

  /**
   * Interaction-tracking identity. Absent on messages created before tracking. When
   * a null/undefined value is observed, it indicates that there is no available
   * data.
   */
  item_id?: string | null;

  /**
   * New limit offset for trailing stop-limit orders (signed)
   */
  limit_offset?: string | null;

  /**
   * New limit price for the order
   */
  limit_price?: string | null;

  /**
   * Order ID to modify.
   */
  order_id?: string;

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
  trailing_offset_type?: OrdersAPI.TrailingOffsetType | null;
}

/**
 * Multileg strategy prefill action.
 */
export interface PrefillNewMultilegOrderAction {
  /**
   * Multileg orders to prefill using the same shape accepted by the orders API.
   */
  orders: Array<PrefillNewMultilegOrderRequest>;
}

/**
 * Request to submit a new multileg order strategy. Replace the example option
 * symbols with contracts available to trade.
 */
export interface PrefillNewMultilegOrderRequest {
  /**
   * Legs that compose the strategy. A strategy has 2 to 4 legs on one underlier and
   * must form a supported strategy.
   */
  legs: Array<OrdersAPI.NewOrderMultilegLegRequest>;

  /**
   * Type of order. A multileg order accepts `MARKET` or `LIMIT` only.
   */
  order_type: OrdersAPI.RequestOrderType;

  /**
   * Time in force. `MARKET` orders require `DAY`. `LIMIT` orders accept `DAY` or
   * `GOOD_TILL_CANCEL`.
   */
  time_in_force: OrdersAPI.RequestTimeInForce;

  /**
   * Optional client-provided unique ID (idempotency). Required to be unique per
   * account.
   */
  id?: string | null;

  /**
   * Interaction-tracking identity. Absent on messages created before tracking. When
   * a null/undefined value is observed, it indicates that there is no available
   * data.
   */
  item_id?: string | null;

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
 * New-order prefill action.
 */
export interface PrefillNewOrderAction {
  /**
   * Orders to prefill using the same shape accepted by the orders API.
   */
  orders: Array<PrefillNewOrderRequest>;
}

/**
 * Request to submit a new order
 */
export interface PrefillNewOrderRequest {
  /**
   * Type of order
   */
  order_type: OrdersAPI.RequestOrderType;

  /**
   * Quantity to trade. For COMMON_STOCK: shares (may be fractional if supported).
   * For OPTION (single-leg): contracts (must be an integer)
   */
  quantity: string;

  /**
   * Side of the order
   */
  side: OrdersAPI.Side;

  /**
   * Time in force
   */
  time_in_force: OrdersAPI.RequestTimeInForce;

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
  instrument_id?: OrdersAPI.InstrumentIDOrSymbol | null;

  /**
   * Interaction-tracking identity. Absent on messages created before tracking. When
   * a null/undefined value is observed, it indicates that there is no available
   * data.
   */
  item_id?: string | null;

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
  position_intent?: OrdersAPI.RequestPositionEffect | null;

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
  strategy?: OrdersAPI.OrderStrategy | null;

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
  trailing_offset_type?: OrdersAPI.TrailingOffsetType | null;
}

/**
 * Action to prefill order details for user confirmation.
 *
 * The user must review and authorize the order before submission to the trading
 * API. This action provides parsed order data that can be used to prefill an order
 * ticket UI or submitted directly via the orders API after user confirmation.
 */
export type PrefillOrderAction =
  | PrefillOrderAction.PrefillNewOrderAction
  | PrefillOrderAction.PrefillCancelOrderAction
  | PrefillOrderAction.PrefillModifyOrderAction
  | PrefillOrderAction.PrefillNewMultilegOrderAction;

export namespace PrefillOrderAction {
  /**
   * Create one or more new orders.
   */
  export interface PrefillNewOrderAction extends OmniAIAPI.PrefillNewOrderAction {
    action_type: 'NEW';
  }

  /**
   * Cancel one or more existing orders.
   */
  export interface PrefillCancelOrderAction extends OmniAIAPI.PrefillCancelOrderAction {
    action_type: 'CANCEL';
  }

  /**
   * Modify one or more existing orders.
   */
  export interface PrefillModifyOrderAction extends OmniAIAPI.PrefillModifyOrderAction {
    action_type: 'MODIFY';
  }

  /**
   * Create one or more new multileg strategy orders.
   */
  export interface PrefillNewMultilegOrderAction extends OmniAIAPI.PrefillNewMultilegOrderAction {
    action_type: 'NEW_MULTILEG';
  }
}

/**
 * Prompt-style button behavior.
 */
export interface PromptButtonAction {
  /**
   * Prompt text to submit as the next user turn.
   */
  prompt: string;
}

/**
 * Structured actions that Omni AI can return to clients.
 *
 * These actions provide machine-readable instructions for the client to execute,
 * such as prefilling an order ticket, opening a chart, or navigating to a route.
 */
export type StructuredAction =
  | StructuredAction.PrefillOrder
  | StructuredAction.OpenChart
  | StructuredAction.OpenScreener
  | StructuredAction.OpenEntitlementConsent;

export namespace StructuredAction {
  /**
   * Prefill an order ticket for user confirmation
   */
  export interface PrefillOrder {
    /**
     * Prefill an order ticket for user confirmation
     */
    prefill_order: OmniAIAPI.PrefillOrderAction;
  }

  /**
   * Open a chart for a symbol
   */
  export interface OpenChart {
    /**
     * Open a chart for a symbol
     */
    open_chart: OmniAIAPI.OpenChartAction;
  }

  /**
   * Open a stock screener with filters
   */
  export interface OpenScreener {
    /**
     * Open a stock screener with filters
     */
    open_screener: OmniAIAPI.OpenScreenerAction;
  }

  /**
   * Open entitlement consent flow
   */
  export interface OpenEntitlementConsent {
    /**
     * Open entitlement consent flow
     */
    open_entitlement_consent: OmniAIAPI.OpenEntitlementConsentAction;
  }
}

/**
 * Structured-action button behavior.
 */
export interface StructuredActionButtonAction {
  /**
   * UUID of a `structured_action` content part in the same message. When a
   * null/undefined value is observed, it indicates it does not apply.
   */
  actionId?: string | null;
}

/**
 * Suggested follow-up buttons rendered at the end of an assistant message.
 */
export interface SuggestedActionsPayload {
  /**
   * Ordered message-level buttons.
   */
  actionButtons?: Array<ActionButton>;

  /**
   * IDs of buttons clicked by the current user.
   */
  clickedItemIds?: Array<string>;
}

/**
 * One node of a composed UI tree.
 */
export interface UiNode {
  /**
   * Catalog component name.
   */
  type: string;

  /**
   * Nested nodes (each shaped like this one), only where the component's `children`
   * allows them. Typed as generic objects so the schema is not self-referential,
   * which SDK generators handle poorly.
   */
  children?: Array<unknown>;

  /**
   * Props that satisfy the component's `props_schema`. Omitted when the component
   * has none.
   */
  props?: unknown;
}

/**
 * Model-composed UI, built only from Omni's built-in component catalog.
 *
 * Omni composes a UI in the background after the response is saved, so a UI can be
 * `pending` when you first read the message. Read the message again until no `ui`
 * part is `pending`.
 */
export interface UiPayload {
  /**
   * Whether the UI is still composing, composed, or could not be composed.
   */
  status: UiStatus;

  /**
   * Stable identifier of this UI within the message.
   */
  ui_id: string;

  /**
   * Root of the component tree. Present only when `status` is `ready`.
   */
  root?: UiNode | null;
}

/**
 * Where a model-composed UI stands.
 *
 * `pending`: Omni is still composing the UI; it has no `root` yet. `ready`: the UI
 * is composed and has a `root`. `failed`: Omni could not compose the UI; it has no
 * `root` and never will, so do not wait for it. `ready` and `failed` are final.
 */
export type UiStatus = 'pending' | 'ready' | 'failed';

OmniAI.Entitlements = Entitlements;
OmniAI.Messages = Messages;
OmniAI.Responses = Responses;
OmniAI.Threads = Threads;

export declare namespace OmniAI {
  export {
    type ActionButton as ActionButton,
    type Capability as Capability,
    type ChartPayload as ChartPayload,
    type ChartPoint as ChartPoint,
    type ChartSeries as ChartSeries,
    type ContentPartChartPayload as ContentPartChartPayload,
    type ContentPartCustomPayload as ContentPartCustomPayload,
    type ContentPartStructuredActionPayload as ContentPartStructuredActionPayload,
    type ContentPartSuggestedActionsPayload as ContentPartSuggestedActionsPayload,
    type ContentPartTextPayload as ContentPartTextPayload,
    type ContentPartThinkingPayload as ContentPartThinkingPayload,
    type ContentPartUiPayload as ContentPartUiPayload,
    type DataChart as DataChart,
    type EntitlementAgreementKey as EntitlementAgreementKey,
    type EntitlementCode as EntitlementCode,
    type OpenChartAction as OpenChartAction,
    type OpenEntitlementConsentAction as OpenEntitlementConsentAction,
    type OpenScreenerAction as OpenScreenerAction,
    type PrefillCancelOrderAction as PrefillCancelOrderAction,
    type PrefillCancelOrderRequest as PrefillCancelOrderRequest,
    type PrefillModifyOrderAction as PrefillModifyOrderAction,
    type PrefillModifyOrderRequest as PrefillModifyOrderRequest,
    type PrefillNewMultilegOrderAction as PrefillNewMultilegOrderAction,
    type PrefillNewMultilegOrderRequest as PrefillNewMultilegOrderRequest,
    type PrefillNewOrderAction as PrefillNewOrderAction,
    type PrefillNewOrderRequest as PrefillNewOrderRequest,
    type PrefillOrderAction as PrefillOrderAction,
    type PromptButtonAction as PromptButtonAction,
    type StructuredAction as StructuredAction,
    type StructuredActionButtonAction as StructuredActionButtonAction,
    type SuggestedActionsPayload as SuggestedActionsPayload,
    type UiNode as UiNode,
    type UiPayload as UiPayload,
    type UiStatus as UiStatus,
  };

  export {
    Entitlements as Entitlements,
    type CreateEntitlementsRequest as CreateEntitlementsRequest,
    type DeleteEntitlementResponse as DeleteEntitlementResponse,
    type EntitlementAgreementResource as EntitlementAgreementResource,
    type EntitlementAgreementResourceList as EntitlementAgreementResourceList,
    type EntitlementResource as EntitlementResource,
    type EntitlementResourceList as EntitlementResourceList,
    type EntitlementStatusResource as EntitlementStatusResource,
    type EntitlementStatusResourceList as EntitlementStatusResourceList,
    type OptOutEntitlementsRequest as OptOutEntitlementsRequest,
    type EntitlementCreateEntitlementsResponse as EntitlementCreateEntitlementsResponse,
    type EntitlementDeleteEntitlementResponse as EntitlementDeleteEntitlementResponse,
    type EntitlementGetEntitlementAgreementsResponse as EntitlementGetEntitlementAgreementsResponse,
    type EntitlementGetEntitlementStatusResponse as EntitlementGetEntitlementStatusResponse,
    type EntitlementGetEntitlementsResponse as EntitlementGetEntitlementsResponse,
    type EntitlementOptOutEntitlementsResponse as EntitlementOptOutEntitlementsResponse,
    type EntitlementCreateEntitlementsParams as EntitlementCreateEntitlementsParams,
    type EntitlementGetEntitlementStatusParams as EntitlementGetEntitlementStatusParams,
    type EntitlementGetEntitlementsParams as EntitlementGetEntitlementsParams,
    type EntitlementOptOutEntitlementsParams as EntitlementOptOutEntitlementsParams,
  };

  export {
    Messages as Messages,
    type CreateFeedbackRequest as CreateFeedbackRequest,
    type CreateFeedbackResponse as CreateFeedbackResponse,
    type MessageGetMessageByIDResponse as MessageGetMessageByIDResponse,
    type MessageSubmitFeedbackResponse as MessageSubmitFeedbackResponse,
    type MessageGetMessageByIDParams as MessageGetMessageByIDParams,
    type MessageSubmitFeedbackParams as MessageSubmitFeedbackParams,
  };

  export {
    Responses as Responses,
    type CancelResponsePayload as CancelResponsePayload,
    type ErrorStatus as ErrorStatus,
    type Response as Response,
    type ResponseContent as ResponseContent,
    type ResponseContentPart as ResponseContentPart,
    type ResponseStatus as ResponseStatus,
    type ResponseCancelResponseResponse as ResponseCancelResponseResponse,
    type ResponseGetResponseByIDResponse as ResponseGetResponseByIDResponse,
    type ResponseCancelResponseParams as ResponseCancelResponseParams,
    type ResponseGetResponseByIDParams as ResponseGetResponseByIDParams,
  };

  export {
    Threads as Threads,
    type ContextItem as ContextItem,
    type ConversationMode as ConversationMode,
    type CreateMessageRequest as CreateMessageRequest,
    type CreateMessageResponse as CreateMessageResponse,
    type CreateThreadRequest as CreateThreadRequest,
    type CreateThreadResponse as CreateThreadResponse,
    type DeepInsightsTarget as DeepInsightsTarget,
    type DeepInsightsTargetType as DeepInsightsTargetType,
    type Message as Message,
    type MessageContent as MessageContent,
    type MessageContentPart as MessageContentPart,
    type MessageList as MessageList,
    type MessageOutcome as MessageOutcome,
    type MessageRole as MessageRole,
    type Thread as Thread,
    type ThreadList as ThreadList,
    type TurnContext as TurnContext,
    type ThreadCreateMessageResponse as ThreadCreateMessageResponse,
    type ThreadCreateThreadResponse as ThreadCreateThreadResponse,
    type ThreadGetMessagesResponse as ThreadGetMessagesResponse,
    type ThreadGetThreadByIDResponse as ThreadGetThreadByIDResponse,
    type ThreadGetThreadResponseResponse as ThreadGetThreadResponseResponse,
    type ThreadGetThreadsResponse as ThreadGetThreadsResponse,
    type ThreadCreateMessageParams as ThreadCreateMessageParams,
    type ThreadCreateThreadParams as ThreadCreateThreadParams,
    type ThreadGetMessagesParams as ThreadGetMessagesParams,
    type ThreadGetThreadByIDParams as ThreadGetThreadByIDParams,
    type ThreadGetThreadResponseParams as ThreadGetThreadResponseParams,
    type ThreadGetThreadsParams as ThreadGetThreadsParams,
  };
}
