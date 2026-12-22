# Shared

Types:

- <code><a href="./src/resources/shared.ts">APIError</a></code>
- <code><a href="./src/resources/shared.ts">BaseResponse</a></code>
- <code><a href="./src/resources/shared.ts">ResponseMetadata</a></code>

# V1

Types:

- <code><a href="./src/resources/v1/v1.ts">SecurityType</a></code>
- <code><a href="./src/resources/v1/v1.ts">SortDirection</a></code>

## Accounts

Types:

- <code><a href="./src/resources/v1/accounts.ts">Account</a></code>
- <code><a href="./src/resources/v1/accounts.ts">AccountBalances</a></code>
- <code><a href="./src/resources/v1/accounts.ts">AccountBalancesSma</a></code>
- <code><a href="./src/resources/v1/accounts.ts">AccountBalancesSod</a></code>
- <code><a href="./src/resources/v1/accounts.ts">AccountHolderEntityKind</a></code>
- <code><a href="./src/resources/v1/accounts.ts">AccountList</a></code>
- <code><a href="./src/resources/v1/accounts.ts">AccountSettings</a></code>
- <code><a href="./src/resources/v1/accounts.ts">AccountStatus</a></code>
- <code><a href="./src/resources/v1/accounts.ts">AccountSubtype</a></code>
- <code><a href="./src/resources/v1/accounts.ts">AccountType</a></code>
- <code><a href="./src/resources/v1/accounts.ts">AccountWithPersonalDetails</a></code>
- <code><a href="./src/resources/v1/accounts.ts">ActivityState</a></code>
- <code><a href="./src/resources/v1/accounts.ts">ActivityType</a></code>
- <code><a href="./src/resources/v1/accounts.ts">Address</a></code>
- <code><a href="./src/resources/v1/accounts.ts">MarginDetails</a></code>
- <code><a href="./src/resources/v1/accounts.ts">MarginDetailsUsage</a></code>
- <code><a href="./src/resources/v1/accounts.ts">MarginMultiplier</a></code>
- <code><a href="./src/resources/v1/accounts.ts">MarginSession</a></code>
- <code><a href="./src/resources/v1/accounts.ts">MarginSessionDetails</a></code>
- <code><a href="./src/resources/v1/accounts.ts">MarginTopContributor</a></code>
- <code><a href="./src/resources/v1/accounts.ts">MarginType</a></code>
- <code><a href="./src/resources/v1/accounts.ts">NonTradeActivity</a></code>
- <code><a href="./src/resources/v1/accounts.ts">NonTradeActivityList</a></code>
- <code><a href="./src/resources/v1/accounts.ts">PortfolioHistoryResponse</a></code>
- <code><a href="./src/resources/v1/accounts.ts">PortfolioHistorySegment</a></code>
- <code><a href="./src/resources/v1/accounts.ts">PredictionMarketBalances</a></code>
- <code><a href="./src/resources/v1/accounts.ts">RiskSettings</a></code>
- <code><a href="./src/resources/v1/accounts.ts">RiskSettingsUpdate</a></code>
- <code><a href="./src/resources/v1/accounts.ts">UpdateAccountSettingsRequest</a></code>
- <code><a href="./src/resources/v1/accounts.ts">AccountGetAccountBalancesResponse</a></code>
- <code><a href="./src/resources/v1/accounts.ts">AccountGetAccountByIDResponse</a></code>
- <code><a href="./src/resources/v1/accounts.ts">AccountGetAccountsResponse</a></code>
- <code><a href="./src/resources/v1/accounts.ts">AccountGetNonTradeActivitiesResponse</a></code>
- <code><a href="./src/resources/v1/accounts.ts">AccountGetPortfolioHistoryResponse</a></code>
- <code><a href="./src/resources/v1/accounts.ts">AccountPatchAccountByIDResponse</a></code>

Methods:

- <code title="get /v1/accounts/{account_id}/balances">client.v1.accounts.<a href="./src/resources/v1/accounts.ts">getAccountBalances</a>(accountID, { ...params }) -> AccountGetAccountBalancesResponse</code>
- <code title="get /v1/accounts/{account_id}">client.v1.accounts.<a href="./src/resources/v1/accounts.ts">getAccountByID</a>(accountID) -> AccountGetAccountByIDResponse</code>
- <code title="get /v1/accounts">client.v1.accounts.<a href="./src/resources/v1/accounts.ts">getAccounts</a>({ ...params }) -> AccountGetAccountsResponse</code>
- <code title="get /v1/accounts/{account_id}/non-trade-activities">client.v1.accounts.<a href="./src/resources/v1/accounts.ts">getNonTradeActivities</a>(accountID, { ...params }) -> AccountGetNonTradeActivitiesResponse</code>
- <code title="get /v1/accounts/{account_id}/portfolio-history">client.v1.accounts.<a href="./src/resources/v1/accounts.ts">getPortfolioHistory</a>(accountID, { ...params }) -> AccountGetPortfolioHistoryResponse</code>
- <code title="patch /v1/accounts/{account_id}">client.v1.accounts.<a href="./src/resources/v1/accounts.ts">patchAccountByID</a>(accountID, { ...params }) -> AccountPatchAccountByIDResponse</code>

## APIVersion

Types:

- <code><a href="./src/resources/v1/api-version.ts">Version</a></code>
- <code><a href="./src/resources/v1/api-version.ts">APIVersionGetVersionResponse</a></code>

Methods:

- <code title="get /v1/version">client.v1.apiVersion.<a href="./src/resources/v1/api-version.ts">getVersion</a>() -> APIVersionGetVersionResponse</code>

## Calendar

Types:

- <code><a href="./src/resources/v1/calendar.ts">ClockDetail</a></code>
- <code><a href="./src/resources/v1/calendar.ts">DayType</a></code>
- <code><a href="./src/resources/v1/calendar.ts">EconomicEvent</a></code>
- <code><a href="./src/resources/v1/calendar.ts">EconomicEventImpact</a></code>
- <code><a href="./src/resources/v1/calendar.ts">EconomicEventList</a></code>
- <code><a href="./src/resources/v1/calendar.ts">EconomicEventUnit</a></code>
- <code><a href="./src/resources/v1/calendar.ts">MarketHoursDetail</a></code>
- <code><a href="./src/resources/v1/calendar.ts">MarketHoursDetailList</a></code>
- <code><a href="./src/resources/v1/calendar.ts">MarketSessionType</a></code>
- <code><a href="./src/resources/v1/calendar.ts">MarketStatus</a></code>
- <code><a href="./src/resources/v1/calendar.ts">MarketType</a></code>
- <code><a href="./src/resources/v1/calendar.ts">SessionSchedule</a></code>
- <code><a href="./src/resources/v1/calendar.ts">TradingSessions</a></code>
- <code><a href="./src/resources/v1/calendar.ts">CalendarGetClockResponse</a></code>
- <code><a href="./src/resources/v1/calendar.ts">CalendarGetEconomicEventsCalendarResponse</a></code>
- <code><a href="./src/resources/v1/calendar.ts">CalendarGetMarketHoursCalendarResponse</a></code>

Methods:

- <code title="get /v1/clock">client.v1.calendar.<a href="./src/resources/v1/calendar.ts">getClock</a>() -> CalendarGetClockResponse</code>
- <code title="get /v1/calendars/economic-events">client.v1.calendar.<a href="./src/resources/v1/calendar.ts">getEconomicEventsCalendar</a>({ ...params }) -> CalendarGetEconomicEventsCalendarResponse</code>
- <code title="get /v1/calendars/market-hours">client.v1.calendar.<a href="./src/resources/v1/calendar.ts">getMarketHoursCalendar</a>({ ...params }) -> CalendarGetMarketHoursCalendarResponse</code>

## InstrumentData

Types:

- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">AllEventsEventType</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">AnalystDistribution</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">AnalystRating</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">FiscalPeriodType</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">FiscalQuarter</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentAllEventsData</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentAnalystConsensus</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentBalanceSheetStatement</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentBalanceSheetStatementList</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentCashFlowStatement</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentCashFlowStatementList</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentDividendEvent</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentEarnings</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentEarningsTranscript</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentEarningsTranscriptList</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentEventEnvelope</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentEventIpoItem</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentEventsByDate</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentEventsData</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentFundamentals</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentIncomeStatement</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentIncomeStatementList</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentIpoEvent</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentSplitEvent</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">PriceTarget</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">ReportTime</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentDataGetAllInstrumentEventsResponse</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentDataGetInstrumentAnalystConsensusResponse</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentDataGetInstrumentBalanceSheetStatementsResponse</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentDataGetInstrumentCashFlowStatementsResponse</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentDataGetInstrumentEarningsTranscriptsResponse</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentDataGetInstrumentEventsResponse</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentDataGetInstrumentFundamentalsResponse</a></code>
- <code><a href="./src/resources/v1/instrument-data/instrument-data.ts">InstrumentDataGetInstrumentIncomeStatementsResponse</a></code>

Methods:

- <code title="get /v1/instruments/events">client.v1.instrumentData.<a href="./src/resources/v1/instrument-data/instrument-data.ts">getAllInstrumentEvents</a>({ ...params }) -> InstrumentDataGetAllInstrumentEventsResponse</code>
- <code title="get /v1/instruments/{instrument_id}/analyst-reporting">client.v1.instrumentData.<a href="./src/resources/v1/instrument-data/instrument-data.ts">getInstrumentAnalystConsensus</a>(instrumentID, { ...params }) -> InstrumentDataGetInstrumentAnalystConsensusResponse</code>
- <code title="get /v1/instruments/{instrument_id}/balance-sheets">client.v1.instrumentData.<a href="./src/resources/v1/instrument-data/instrument-data.ts">getInstrumentBalanceSheetStatements</a>(instrumentID, { ...params }) -> InstrumentDataGetInstrumentBalanceSheetStatementsResponse</code>
- <code title="get /v1/instruments/{instrument_id}/cash-flow-statements">client.v1.instrumentData.<a href="./src/resources/v1/instrument-data/instrument-data.ts">getInstrumentCashFlowStatements</a>(instrumentID, { ...params }) -> InstrumentDataGetInstrumentCashFlowStatementsResponse</code>
- <code title="get /v1/instruments/{instrument_id}/earnings-transcripts">client.v1.instrumentData.<a href="./src/resources/v1/instrument-data/instrument-data.ts">getInstrumentEarningsTranscripts</a>(instrumentID, { ...params }) -> InstrumentDataGetInstrumentEarningsTranscriptsResponse</code>
- <code title="get /v1/instruments/{instrument_id}/events">client.v1.instrumentData.<a href="./src/resources/v1/instrument-data/instrument-data.ts">getInstrumentEvents</a>(instrumentID, { ...params }) -> InstrumentDataGetInstrumentEventsResponse</code>
- <code title="get /v1/instruments/{instrument_id}/fundamentals">client.v1.instrumentData.<a href="./src/resources/v1/instrument-data/instrument-data.ts">getInstrumentFundamentals</a>(instrumentID) -> InstrumentDataGetInstrumentFundamentalsResponse</code>
- <code title="get /v1/instruments/{instrument_id}/income-statements">client.v1.instrumentData.<a href="./src/resources/v1/instrument-data/instrument-data.ts">getInstrumentIncomeStatements</a>(instrumentID, { ...params }) -> InstrumentDataGetInstrumentIncomeStatementsResponse</code>

### MarketData

Types:

- <code><a href="./src/resources/v1/instrument-data/market-data.ts">DailySummary</a></code>
- <code><a href="./src/resources/v1/instrument-data/market-data.ts">DailySummaryList</a></code>
- <code><a href="./src/resources/v1/instrument-data/market-data.ts">MarketDataSnapshot</a></code>
- <code><a href="./src/resources/v1/instrument-data/market-data.ts">MarketDataSnapshotList</a></code>
- <code><a href="./src/resources/v1/instrument-data/market-data.ts">SnapshotGreeks</a></code>
- <code><a href="./src/resources/v1/instrument-data/market-data.ts">SnapshotLastTrade</a></code>
- <code><a href="./src/resources/v1/instrument-data/market-data.ts">SnapshotQuote</a></code>
- <code><a href="./src/resources/v1/instrument-data/market-data.ts">SnapshotSession</a></code>
- <code><a href="./src/resources/v1/instrument-data/market-data.ts">MarketDataGetDailySummariesResponse</a></code>
- <code><a href="./src/resources/v1/instrument-data/market-data.ts">MarketDataGetSnapshotsResponse</a></code>

Methods:

- <code title="get /v1/market-data/daily-summary">client.v1.instrumentData.marketData.<a href="./src/resources/v1/instrument-data/market-data.ts">getDailySummaries</a>({ ...params }) -> MarketDataGetDailySummariesResponse</code>
- <code title="get /v1/market-data/snapshot">client.v1.instrumentData.marketData.<a href="./src/resources/v1/instrument-data/market-data.ts">getSnapshots</a>({ ...params }) -> MarketDataGetSnapshotsResponse</code>

### News

Types:

- <code><a href="./src/resources/v1/instrument-data/news.ts">NewsInstrument</a></code>
- <code><a href="./src/resources/v1/instrument-data/news.ts">NewsItem</a></code>
- <code><a href="./src/resources/v1/instrument-data/news.ts">NewsItemList</a></code>
- <code><a href="./src/resources/v1/instrument-data/news.ts">NewsType</a></code>
- <code><a href="./src/resources/v1/instrument-data/news.ts">NewsGetNewsResponse</a></code>

Methods:

- <code title="get /v1/news">client.v1.instrumentData.news.<a href="./src/resources/v1/instrument-data/news.ts">getNews</a>({ ...params }) -> NewsGetNewsResponse</code>

## Instruments

Types:

- <code><a href="./src/resources/v1/instruments.ts">ContractType</a></code>
- <code><a href="./src/resources/v1/instruments.ts">ExerciseStyle</a></code>
- <code><a href="./src/resources/v1/instruments.ts">Instrument</a></code>
- <code><a href="./src/resources/v1/instruments.ts">InstrumentCore</a></code>
- <code><a href="./src/resources/v1/instruments.ts">InstrumentCoreList</a></code>
- <code><a href="./src/resources/v1/instruments.ts">ListingType</a></code>
- <code><a href="./src/resources/v1/instruments.ts">NotShortableReason</a></code>
- <code><a href="./src/resources/v1/instruments.ts">OptionExpiryDate</a></code>
- <code><a href="./src/resources/v1/instruments.ts">OptionsContract</a></code>
- <code><a href="./src/resources/v1/instruments.ts">OptionsContractList</a></code>
- <code><a href="./src/resources/v1/instruments.ts">PayoutType</a></code>
- <code><a href="./src/resources/v1/instruments.ts">PredictionCategories</a></code>
- <code><a href="./src/resources/v1/instruments.ts">PredictionEvent</a></code>
- <code><a href="./src/resources/v1/instruments.ts">PredictionEventStatus</a></code>
- <code><a href="./src/resources/v1/instruments.ts">PredictionEvents</a></code>
- <code><a href="./src/resources/v1/instruments.ts">PredictionMarket</a></code>
- <code><a href="./src/resources/v1/instruments.ts">PredictionMarketOutcome</a></code>
- <code><a href="./src/resources/v1/instruments.ts">PredictionMarketStatus</a></code>
- <code><a href="./src/resources/v1/instruments.ts">PredictionMarketSummary</a></code>
- <code><a href="./src/resources/v1/instruments.ts">PredictionMarkets</a></code>
- <code><a href="./src/resources/v1/instruments.ts">PredictionSeries</a></code>
- <code><a href="./src/resources/v1/instruments.ts">PredictionSeriesFrequency</a></code>
- <code><a href="./src/resources/v1/instruments.ts">PredictionSeriesList</a></code>
- <code><a href="./src/resources/v1/instruments.ts">ShortableAttribute</a></code>
- <code><a href="./src/resources/v1/instruments.ts">StrikeType</a></code>
- <code><a href="./src/resources/v1/instruments.ts">TickRule</a></code>
- <code><a href="./src/resources/v1/instruments.ts">InstrumentGetInstrumentByIDResponse</a></code>
- <code><a href="./src/resources/v1/instruments.ts">InstrumentGetInstrumentsResponse</a></code>
- <code><a href="./src/resources/v1/instruments.ts">InstrumentGetOptionContractsResponse</a></code>
- <code><a href="./src/resources/v1/instruments.ts">InstrumentGetPredictionCategoriesResponse</a></code>
- <code><a href="./src/resources/v1/instruments.ts">InstrumentGetPredictionEventsResponse</a></code>
- <code><a href="./src/resources/v1/instruments.ts">InstrumentGetPredictionMarketsResponse</a></code>
- <code><a href="./src/resources/v1/instruments.ts">InstrumentGetPredictionSeriesResponse</a></code>
- <code><a href="./src/resources/v1/instruments.ts">InstrumentSearchInstrumentsResponse</a></code>

Methods:

- <code title="get /v1/instruments/{instrument_id}">client.v1.instruments.<a href="./src/resources/v1/instruments.ts">getInstrumentByID</a>(instrumentID, { ...params }) -> InstrumentGetInstrumentByIDResponse</code>
- <code title="get /v1/instruments">client.v1.instruments.<a href="./src/resources/v1/instruments.ts">getInstruments</a>({ ...params }) -> InstrumentGetInstrumentsResponse</code>
- <code title="get /v1/instruments/options/contracts">client.v1.instruments.<a href="./src/resources/v1/instruments.ts">getOptionContracts</a>({ ...params }) -> InstrumentGetOptionContractsResponse</code>
- <code title="get /v1/instruments/predictions/categories">client.v1.instruments.<a href="./src/resources/v1/instruments.ts">getPredictionCategories</a>() -> InstrumentGetPredictionCategoriesResponse</code>
- <code title="get /v1/instruments/predictions/events">client.v1.instruments.<a href="./src/resources/v1/instruments.ts">getPredictionEvents</a>({ ...params }) -> InstrumentGetPredictionEventsResponse</code>
- <code title="get /v1/instruments/predictions/markets">client.v1.instruments.<a href="./src/resources/v1/instruments.ts">getPredictionMarkets</a>({ ...params }) -> InstrumentGetPredictionMarketsResponse</code>
- <code title="get /v1/instruments/predictions/series">client.v1.instruments.<a href="./src/resources/v1/instruments.ts">getPredictionSeries</a>({ ...params }) -> InstrumentGetPredictionSeriesResponse</code>
- <code title="get /v1/instruments/search">client.v1.instruments.<a href="./src/resources/v1/instruments.ts">searchInstruments</a>({ ...params }) -> InstrumentSearchInstrumentsResponse</code>

## Locates

Types:

- <code><a href="./src/resources/v1/locates.ts">Locate</a></code>
- <code><a href="./src/resources/v1/locates.ts">LocateList</a></code>
- <code><a href="./src/resources/v1/locates.ts">LocateRate</a></code>
- <code><a href="./src/resources/v1/locates.ts">LocateRateResult</a></code>
- <code><a href="./src/resources/v1/locates.ts">LocateRateResultList</a></code>
- <code><a href="./src/resources/v1/locates.ts">LocateStatus</a></code>
- <code><a href="./src/resources/v1/locates.ts">LocateGetLocateByIDResponse</a></code>
- <code><a href="./src/resources/v1/locates.ts">LocateGetLocateRateByIDResponse</a></code>
- <code><a href="./src/resources/v1/locates.ts">LocateGetLocateRatesResponse</a></code>
- <code><a href="./src/resources/v1/locates.ts">LocateGetLocatesResponse</a></code>

Methods:

- <code title="get /v1/accounts/{account_id}/locates/{id}">client.v1.locates.<a href="./src/resources/v1/locates.ts">getLocateByID</a>(id, { ...params }) -> LocateGetLocateByIDResponse</code>
- <code title="get /v1/locates/rates/{instrument_id}">client.v1.locates.<a href="./src/resources/v1/locates.ts">getLocateRateByID</a>(instrumentID) -> LocateGetLocateRateByIDResponse</code>
- <code title="get /v1/locates/rates">client.v1.locates.<a href="./src/resources/v1/locates.ts">getLocateRates</a>({ ...params }) -> LocateGetLocateRatesResponse</code>
- <code title="get /v1/accounts/{account_id}/locates">client.v1.locates.<a href="./src/resources/v1/locates.ts">getLocates</a>(accountID, { ...params }) -> LocateGetLocatesResponse</code>

## OmniAI

Types:

- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">ActionButton</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">Capability</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">ChartPayload</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">ChartPoint</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">ChartSeries</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">ContentPartChartPayload</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">ContentPartCustomPayload</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">ContentPartStructuredActionPayload</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">ContentPartSuggestedActionsPayload</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">ContentPartTextPayload</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">ContentPartThinkingPayload</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">ContentPartUiPayload</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">DataChart</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">EntitlementAgreementKey</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">EntitlementCode</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">OpenChartAction</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">OpenEntitlementConsentAction</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">OpenScreenerAction</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">PrefillCancelOrderAction</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">PrefillCancelOrderRequest</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">PrefillModifyOrderAction</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">PrefillModifyOrderRequest</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">PrefillNewMultilegOrderAction</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">PrefillNewMultilegOrderRequest</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">PrefillNewOrderAction</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">PrefillNewOrderRequest</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">PrefillOrderAction</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">PromptButtonAction</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">StructuredAction</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">StructuredActionButtonAction</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">SuggestedActionsPayload</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">UiNode</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">UiPayload</a></code>
- <code><a href="./src/resources/v1/omni-ai/omni-ai.ts">UiStatus</a></code>

### Entitlements

Types:

- <code><a href="./src/resources/v1/omni-ai/entitlements.ts">CreateEntitlementsRequest</a></code>
- <code><a href="./src/resources/v1/omni-ai/entitlements.ts">DeleteEntitlementResponse</a></code>
- <code><a href="./src/resources/v1/omni-ai/entitlements.ts">EntitlementAgreementResource</a></code>
- <code><a href="./src/resources/v1/omni-ai/entitlements.ts">EntitlementAgreementResourceList</a></code>
- <code><a href="./src/resources/v1/omni-ai/entitlements.ts">EntitlementResource</a></code>
- <code><a href="./src/resources/v1/omni-ai/entitlements.ts">EntitlementResourceList</a></code>
- <code><a href="./src/resources/v1/omni-ai/entitlements.ts">EntitlementStatusResource</a></code>
- <code><a href="./src/resources/v1/omni-ai/entitlements.ts">EntitlementStatusResourceList</a></code>
- <code><a href="./src/resources/v1/omni-ai/entitlements.ts">OptOutEntitlementsRequest</a></code>
- <code><a href="./src/resources/v1/omni-ai/entitlements.ts">EntitlementCreateEntitlementsResponse</a></code>
- <code><a href="./src/resources/v1/omni-ai/entitlements.ts">EntitlementDeleteEntitlementResponse</a></code>
- <code><a href="./src/resources/v1/omni-ai/entitlements.ts">EntitlementGetEntitlementAgreementsResponse</a></code>
- <code><a href="./src/resources/v1/omni-ai/entitlements.ts">EntitlementGetEntitlementStatusResponse</a></code>
- <code><a href="./src/resources/v1/omni-ai/entitlements.ts">EntitlementGetEntitlementsResponse</a></code>
- <code><a href="./src/resources/v1/omni-ai/entitlements.ts">EntitlementOptOutEntitlementsResponse</a></code>

Methods:

- <code title="post /v1/omni-ai/entitlements">client.v1.omniAI.entitlements.<a href="./src/resources/v1/omni-ai/entitlements.ts">createEntitlements</a>({ ...params }) -> EntitlementCreateEntitlementsResponse</code>
- <code title="delete /v1/omni-ai/entitlements/{entitlement_id}">client.v1.omniAI.entitlements.<a href="./src/resources/v1/omni-ai/entitlements.ts">deleteEntitlement</a>(entitlementID) -> EntitlementDeleteEntitlementResponse</code>
- <code title="get /v1/omni-ai/entitlement-agreements">client.v1.omniAI.entitlements.<a href="./src/resources/v1/omni-ai/entitlements.ts">getEntitlementAgreements</a>() -> EntitlementGetEntitlementAgreementsResponse</code>
- <code title="get /v1/omni-ai/entitlement-status">client.v1.omniAI.entitlements.<a href="./src/resources/v1/omni-ai/entitlements.ts">getEntitlementStatus</a>({ ...params }) -> EntitlementGetEntitlementStatusResponse</code>
- <code title="get /v1/omni-ai/entitlements">client.v1.omniAI.entitlements.<a href="./src/resources/v1/omni-ai/entitlements.ts">getEntitlements</a>({ ...params }) -> EntitlementGetEntitlementsResponse</code>
- <code title="post /v1/omni-ai/entitlements/opt-out">client.v1.omniAI.entitlements.<a href="./src/resources/v1/omni-ai/entitlements.ts">optOutEntitlements</a>({ ...params }) -> EntitlementOptOutEntitlementsResponse</code>

### Messages

Types:

- <code><a href="./src/resources/v1/omni-ai/messages.ts">CreateFeedbackRequest</a></code>
- <code><a href="./src/resources/v1/omni-ai/messages.ts">CreateFeedbackResponse</a></code>
- <code><a href="./src/resources/v1/omni-ai/messages.ts">MessageGetMessageByIDResponse</a></code>
- <code><a href="./src/resources/v1/omni-ai/messages.ts">MessageSubmitFeedbackResponse</a></code>

Methods:

- <code title="get /v1/omni-ai/messages/{message_id}">client.v1.omniAI.messages.<a href="./src/resources/v1/omni-ai/messages.ts">getMessageByID</a>(messageID, { ...params }) -> MessageGetMessageByIDResponse</code>
- <code title="post /v1/omni-ai/messages/{message_id}/feedback">client.v1.omniAI.messages.<a href="./src/resources/v1/omni-ai/messages.ts">submitFeedback</a>(messageID, { ...params }) -> MessageSubmitFeedbackResponse</code>

### Responses

Types:

- <code><a href="./src/resources/v1/omni-ai/responses.ts">CancelResponsePayload</a></code>
- <code><a href="./src/resources/v1/omni-ai/responses.ts">ErrorStatus</a></code>
- <code><a href="./src/resources/v1/omni-ai/responses.ts">Response</a></code>
- <code><a href="./src/resources/v1/omni-ai/responses.ts">ResponseContent</a></code>
- <code><a href="./src/resources/v1/omni-ai/responses.ts">ResponseContentPart</a></code>
- <code><a href="./src/resources/v1/omni-ai/responses.ts">ResponseStatus</a></code>
- <code><a href="./src/resources/v1/omni-ai/responses.ts">ResponseCancelResponseResponse</a></code>
- <code><a href="./src/resources/v1/omni-ai/responses.ts">ResponseGetResponseByIDResponse</a></code>

Methods:

- <code title="delete /v1/omni-ai/responses/{response_id}">client.v1.omniAI.responses.<a href="./src/resources/v1/omni-ai/responses.ts">cancelResponse</a>(responseID, { ...params }) -> ResponseCancelResponseResponse</code>
- <code title="get /v1/omni-ai/responses/{response_id}">client.v1.omniAI.responses.<a href="./src/resources/v1/omni-ai/responses.ts">getResponseByID</a>(responseID, { ...params }) -> ResponseGetResponseByIDResponse</code>

### Threads

Types:

- <code><a href="./src/resources/v1/omni-ai/threads.ts">ContextItem</a></code>
- <code><a href="./src/resources/v1/omni-ai/threads.ts">ConversationMode</a></code>
- <code><a href="./src/resources/v1/omni-ai/threads.ts">CreateMessageRequest</a></code>
- <code><a href="./src/resources/v1/omni-ai/threads.ts">CreateMessageResponse</a></code>
- <code><a href="./src/resources/v1/omni-ai/threads.ts">CreateThreadRequest</a></code>
- <code><a href="./src/resources/v1/omni-ai/threads.ts">CreateThreadResponse</a></code>
- <code><a href="./src/resources/v1/omni-ai/threads.ts">DeepInsightsTarget</a></code>
- <code><a href="./src/resources/v1/omni-ai/threads.ts">DeepInsightsTargetType</a></code>
- <code><a href="./src/resources/v1/omni-ai/threads.ts">Message</a></code>
- <code><a href="./src/resources/v1/omni-ai/threads.ts">MessageContent</a></code>
- <code><a href="./src/resources/v1/omni-ai/threads.ts">MessageContentPart</a></code>
- <code><a href="./src/resources/v1/omni-ai/threads.ts">MessageList</a></code>
- <code><a href="./src/resources/v1/omni-ai/threads.ts">MessageOutcome</a></code>
- <code><a href="./src/resources/v1/omni-ai/threads.ts">MessageRole</a></code>
- <code><a href="./src/resources/v1/omni-ai/threads.ts">Thread</a></code>
- <code><a href="./src/resources/v1/omni-ai/threads.ts">ThreadList</a></code>
- <code><a href="./src/resources/v1/omni-ai/threads.ts">TurnContext</a></code>
- <code><a href="./src/resources/v1/omni-ai/threads.ts">ThreadCreateMessageResponse</a></code>
- <code><a href="./src/resources/v1/omni-ai/threads.ts">ThreadCreateThreadResponse</a></code>
- <code><a href="./src/resources/v1/omni-ai/threads.ts">ThreadGetMessagesResponse</a></code>
- <code><a href="./src/resources/v1/omni-ai/threads.ts">ThreadGetThreadByIDResponse</a></code>
- <code><a href="./src/resources/v1/omni-ai/threads.ts">ThreadGetThreadResponseResponse</a></code>
- <code><a href="./src/resources/v1/omni-ai/threads.ts">ThreadGetThreadsResponse</a></code>

Methods:

- <code title="post /v1/omni-ai/threads/{thread_id}/messages">client.v1.omniAI.threads.<a href="./src/resources/v1/omni-ai/threads.ts">createMessage</a>(threadID, { ...params }) -> ThreadCreateMessageResponse</code>
- <code title="post /v1/omni-ai/threads">client.v1.omniAI.threads.<a href="./src/resources/v1/omni-ai/threads.ts">createThread</a>({ ...params }) -> ThreadCreateThreadResponse</code>
- <code title="get /v1/omni-ai/threads/{thread_id}/messages">client.v1.omniAI.threads.<a href="./src/resources/v1/omni-ai/threads.ts">getMessages</a>(threadID, { ...params }) -> ThreadGetMessagesResponse</code>
- <code title="get /v1/omni-ai/threads/{thread_id}">client.v1.omniAI.threads.<a href="./src/resources/v1/omni-ai/threads.ts">getThreadByID</a>(threadID, { ...params }) -> ThreadGetThreadByIDResponse</code>
- <code title="get /v1/omni-ai/threads/{thread_id}/response">client.v1.omniAI.threads.<a href="./src/resources/v1/omni-ai/threads.ts">getThreadResponse</a>(threadID, { ...params }) -> ThreadGetThreadResponseResponse</code>
- <code title="get /v1/omni-ai/threads">client.v1.omniAI.threads.<a href="./src/resources/v1/omni-ai/threads.ts">getThreads</a>({ ...params }) -> ThreadGetThreadsResponse</code>

## OmniFeed

Types:

- <code><a href="./src/resources/v1/omni-feed.ts">FeedEvent</a></code>
- <code><a href="./src/resources/v1/omni-feed.ts">FeedEventType</a></code>
- <code><a href="./src/resources/v1/omni-feed.ts">FeedItem</a></code>
- <code><a href="./src/resources/v1/omni-feed.ts">FeedItemKind</a></code>
- <code><a href="./src/resources/v1/omni-feed.ts">FeedItemMetric</a></code>
- <code><a href="./src/resources/v1/omni-feed.ts">FeedMetricType</a></code>
- <code><a href="./src/resources/v1/omni-feed.ts">FeedPage</a></code>
- <code><a href="./src/resources/v1/omni-feed.ts">PostFeedEventRequest</a></code>
- <code><a href="./src/resources/v1/omni-feed.ts">OmniFeedGetFeedResponse</a></code>

Methods:

- <code title="get /v1/omni-ai/feed">client.v1.omniFeed.<a href="./src/resources/v1/omni-feed.ts">getFeed</a>({ ...params }) -> OmniFeedGetFeedResponse</code>
- <code title="post /v1/omni-ai/feed/events">client.v1.omniFeed.<a href="./src/resources/v1/omni-feed.ts">postFeedEvent</a>({ ...params }) -> void</code>

## Orders

Types:

- <code><a href="./src/resources/v1/orders.ts">ContingentOrderResponse</a></code>
- <code><a href="./src/resources/v1/orders.ts">EventContractExecution</a></code>
- <code><a href="./src/resources/v1/orders.ts">EventContractOrder</a></code>
- <code><a href="./src/resources/v1/orders.ts">EventContractSide</a></code>
- <code><a href="./src/resources/v1/orders.ts">Execution</a></code>
- <code><a href="./src/resources/v1/orders.ts">ExecutionLeg</a></code>
- <code><a href="./src/resources/v1/orders.ts">ExecutionList</a></code>
- <code><a href="./src/resources/v1/orders.ts">Fees</a></code>
- <code><a href="./src/resources/v1/orders.ts">InstrumentIDOrSymbol</a></code>
- <code><a href="./src/resources/v1/orders.ts">NewOrderMultilegLegRequest</a></code>
- <code><a href="./src/resources/v1/orders.ts">NewOrderMultilegRequest</a></code>
- <code><a href="./src/resources/v1/orders.ts">NewOrderOcoRequest</a></code>
- <code><a href="./src/resources/v1/orders.ts">NewOrderOtoRequest</a></code>
- <code><a href="./src/resources/v1/orders.ts">NewOrderRequest</a></code>
- <code><a href="./src/resources/v1/orders.ts">OcoResponse</a></code>
- <code><a href="./src/resources/v1/orders.ts">Order</a></code>
- <code><a href="./src/resources/v1/orders.ts">OrderLeg</a></code>
- <code><a href="./src/resources/v1/orders.ts">OrderList</a></code>
- <code><a href="./src/resources/v1/orders.ts">OrderPreview</a></code>
- <code><a href="./src/resources/v1/orders.ts">OrderPreviewAmount</a></code>
- <code><a href="./src/resources/v1/orders.ts">OrderPreviewDelta</a></code>
- <code><a href="./src/resources/v1/orders.ts">OrderPreviewEntry</a></code>
- <code><a href="./src/resources/v1/orders.ts">OrderPreviewEntryList</a></code>
- <code><a href="./src/resources/v1/orders.ts">OrderPreviewError</a></code>
- <code><a href="./src/resources/v1/orders.ts">OrderPreviewMarginDetails</a></code>
- <code><a href="./src/resources/v1/orders.ts">OrderPreviewOutcome</a></code>
- <code><a href="./src/resources/v1/orders.ts">OrderPreviewPosition</a></code>
- <code><a href="./src/resources/v1/orders.ts">OrderStatus</a></code>
- <code><a href="./src/resources/v1/orders.ts">OrderStrategy</a></code>
- <code><a href="./src/resources/v1/orders.ts">OrderSubmissionRequest</a></code>
- <code><a href="./src/resources/v1/orders.ts">OrderType</a></code>
- <code><a href="./src/resources/v1/orders.ts">OtoResponse</a></code>
- <code><a href="./src/resources/v1/orders.ts">ReplaceOrderRequest</a></code>
- <code><a href="./src/resources/v1/orders.ts">RequestOrderType</a></code>
- <code><a href="./src/resources/v1/orders.ts">RequestPositionEffect</a></code>
- <code><a href="./src/resources/v1/orders.ts">RequestTimeInForce</a></code>
- <code><a href="./src/resources/v1/orders.ts">SecurityIdentifier</a></code>
- <code><a href="./src/resources/v1/orders.ts">Side</a></code>
- <code><a href="./src/resources/v1/orders.ts">TimeInForce</a></code>
- <code><a href="./src/resources/v1/orders.ts">TrailingOffsetType</a></code>
- <code><a href="./src/resources/v1/orders.ts">OrderCancelAllOpenOrdersResponse</a></code>
- <code><a href="./src/resources/v1/orders.ts">OrderCancelOpenOrderResponse</a></code>
- <code><a href="./src/resources/v1/orders.ts">OrderGetExecutionsResponse</a></code>
- <code><a href="./src/resources/v1/orders.ts">OrderGetOrderByIDResponse</a></code>
- <code><a href="./src/resources/v1/orders.ts">OrderGetOrdersResponse</a></code>
- <code><a href="./src/resources/v1/orders.ts">OrderPreviewOrdersResponse</a></code>
- <code><a href="./src/resources/v1/orders.ts">OrderReplaceOrderResponse</a></code>
- <code><a href="./src/resources/v1/orders.ts">OrderSubmitOrdersResponse</a></code>

Methods:

- <code title="delete /v1/accounts/{account_id}/orders">client.v1.orders.<a href="./src/resources/v1/orders.ts">cancelAllOpenOrders</a>(accountID, { ...params }) -> OrderCancelAllOpenOrdersResponse</code>
- <code title="delete /v1/accounts/{account_id}/orders/{order_id}">client.v1.orders.<a href="./src/resources/v1/orders.ts">cancelOpenOrder</a>(orderID, { ...params }) -> OrderCancelOpenOrderResponse</code>
- <code title="get /v1/accounts/{account_id}/executions">client.v1.orders.<a href="./src/resources/v1/orders.ts">getExecutions</a>(accountID, { ...params }) -> OrderGetExecutionsResponse</code>
- <code title="get /v1/accounts/{account_id}/orders/{order_id}">client.v1.orders.<a href="./src/resources/v1/orders.ts">getOrderByID</a>(orderID, { ...params }) -> OrderGetOrderByIDResponse</code>
- <code title="get /v1/accounts/{account_id}/orders">client.v1.orders.<a href="./src/resources/v1/orders.ts">getOrders</a>(accountID, { ...params }) -> OrderGetOrdersResponse</code>
- <code title="post /v1/accounts/{account_id}/orders/preview">client.v1.orders.<a href="./src/resources/v1/orders.ts">previewOrders</a>(accountID, [ ...preview ]) -> OrderPreviewOrdersResponse</code>
- <code title="patch /v1/accounts/{account_id}/orders/{order_id}">client.v1.orders.<a href="./src/resources/v1/orders.ts">replaceOrder</a>(orderID, { ...params }) -> OrderReplaceOrderResponse</code>
- <code title="post /v1/accounts/{account_id}/orders">client.v1.orders.<a href="./src/resources/v1/orders.ts">submitOrders</a>(accountID, [ ...orders ]) -> OrderSubmitOrdersResponse</code>

## Positions

Types:

- <code><a href="./src/resources/v1/positions.ts">ClosePositionRequest</a></code>
- <code><a href="./src/resources/v1/positions.ts">Position</a></code>
- <code><a href="./src/resources/v1/positions.ts">PositionInstruction</a></code>
- <code><a href="./src/resources/v1/positions.ts">PositionInstructionList</a></code>
- <code><a href="./src/resources/v1/positions.ts">PositionInstructionRejection</a></code>
- <code><a href="./src/resources/v1/positions.ts">PositionInstructionStatus</a></code>
- <code><a href="./src/resources/v1/positions.ts">PositionInstructionSubmissionRequest</a></code>
- <code><a href="./src/resources/v1/positions.ts">PositionInstructionType</a></code>
- <code><a href="./src/resources/v1/positions.ts">PositionList</a></code>
- <code><a href="./src/resources/v1/positions.ts">PositionType</a></code>
- <code><a href="./src/resources/v1/positions.ts">PositionCancelPositionInstructionResponse</a></code>
- <code><a href="./src/resources/v1/positions.ts">PositionClosePositionResponse</a></code>
- <code><a href="./src/resources/v1/positions.ts">PositionClosePositionsResponse</a></code>
- <code><a href="./src/resources/v1/positions.ts">PositionGetPositionInstructionsResponse</a></code>
- <code><a href="./src/resources/v1/positions.ts">PositionGetPositionsResponse</a></code>
- <code><a href="./src/resources/v1/positions.ts">PositionSubmitPositionInstructionsResponse</a></code>

Methods:

- <code title="delete /v1/accounts/{account_id}/positions/instructions/{instruction_id}">client.v1.positions.<a href="./src/resources/v1/positions.ts">cancelPositionInstruction</a>(instructionID, { ...params }) -> PositionCancelPositionInstructionResponse</code>
- <code title="delete /v1/accounts/{account_id}/positions/{instrument_id}">client.v1.positions.<a href="./src/resources/v1/positions.ts">closePosition</a>(instrumentID, { ...params }) -> PositionClosePositionResponse</code>
- <code title="delete /v1/accounts/{account_id}/positions">client.v1.positions.<a href="./src/resources/v1/positions.ts">closePositions</a>(accountID, { ...params }) -> PositionClosePositionsResponse</code>
- <code title="get /v1/accounts/{account_id}/positions/instructions">client.v1.positions.<a href="./src/resources/v1/positions.ts">getPositionInstructions</a>(accountID, { ...params }) -> PositionGetPositionInstructionsResponse</code>
- <code title="get /v1/accounts/{account_id}/positions">client.v1.positions.<a href="./src/resources/v1/positions.ts">getPositions</a>(accountID, { ...params }) -> PositionGetPositionsResponse</code>
- <code title="post /v1/accounts/{account_id}/positions/instructions">client.v1.positions.<a href="./src/resources/v1/positions.ts">submitPositionInstructions</a>(accountID, [ ...instructions ]) -> PositionSubmitPositionInstructionsResponse</code>

## PrivateMarkets

Types:

- <code><a href="./src/resources/v1/private-markets/private-markets.ts">ChargedBy</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">CompanyCategory</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">CompanyCitation</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">CompanyCustomer</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">CompanyDetail</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">CompanyDocumentPreview</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">CompanyDocumentRelation</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">CompanyDocumentResource</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">CompanyDocumentType</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">CompanyHeadquarters</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">CompanyLegalEntity</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">CompanyMetricPoint</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">CompanyMetricSeries</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">CompanyNarrativeSection</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">CompanyPerson</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">CompanyPersonRole</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">CompanyProfileResource</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">CompanySocialLink</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">CompanySocialType</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">FeeFrequency</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">FeeType</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">MetricFrequency</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">MetricKey</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">SpvDetail</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">SpvFeeTermResource</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">PrivateMarketGetCompanyByIDResponse</a></code>
- <code><a href="./src/resources/v1/private-markets/private-markets.ts">PrivateMarketGetSpvByIDResponse</a></code>

Methods:

- <code title="get /v1/private-markets/companies/{company_id}">client.v1.privateMarkets.<a href="./src/resources/v1/private-markets/private-markets.ts">getCompanyByID</a>(companyID, { ...params }) -> PrivateMarketGetCompanyByIDResponse</code>
- <code title="get /v1/private-markets/spvs/{spv_id}">client.v1.privateMarkets.<a href="./src/resources/v1/private-markets/private-markets.ts">getSpvByID</a>(spvID, { ...params }) -> PrivateMarketGetSpvByIDResponse</code>

### Iois

Types:

- <code><a href="./src/resources/v1/private-markets/iois.ts">CreateIoiRequest</a></code>
- <code><a href="./src/resources/v1/private-markets/iois.ts">IoiCompanyResource</a></code>
- <code><a href="./src/resources/v1/private-markets/iois.ts">IoiListingResource</a></code>
- <code><a href="./src/resources/v1/private-markets/iois.ts">IoiListingResourceList</a></code>
- <code><a href="./src/resources/v1/private-markets/iois.ts">IoiOfferingResource</a></code>
- <code><a href="./src/resources/v1/private-markets/iois.ts">IoiResource</a></code>
- <code><a href="./src/resources/v1/private-markets/iois.ts">NdaAcceptanceRequest</a></code>
- <code><a href="./src/resources/v1/private-markets/iois.ts">NdaAcceptanceResource</a></code>
- <code><a href="./src/resources/v1/private-markets/iois.ts">UpdateIoiRequest</a></code>
- <code><a href="./src/resources/v1/private-markets/iois.ts">IoisCreateIoiResponse</a></code>
- <code><a href="./src/resources/v1/private-markets/iois.ts">IoisGetIoisResponse</a></code>
- <code><a href="./src/resources/v1/private-markets/iois.ts">IoisUpdateIoiResponse</a></code>

Methods:

- <code title="post /v1/private-markets/iois">client.v1.privateMarkets.iois.<a href="./src/resources/v1/private-markets/iois.ts">createIoi</a>({ ...params }) -> IoisCreateIoiResponse</code>
- <code title="delete /v1/private-markets/iois/{ioi_id}">client.v1.privateMarkets.iois.<a href="./src/resources/v1/private-markets/iois.ts">deleteIoi</a>(ioiID, { ...params }) -> void</code>
- <code title="get /v1/private-markets/iois">client.v1.privateMarkets.iois.<a href="./src/resources/v1/private-markets/iois.ts">getIois</a>({ ...params }) -> IoisGetIoisResponse</code>
- <code title="patch /v1/private-markets/iois/{ioi_id}">client.v1.privateMarkets.iois.<a href="./src/resources/v1/private-markets/iois.ts">updateIoi</a>(ioiID, { ...params }) -> IoisUpdateIoiResponse</code>

### Offerings

Types:

- <code><a href="./src/resources/v1/private-markets/offerings.ts">Currency</a></code>
- <code><a href="./src/resources/v1/private-markets/offerings.ts">MetricUnit</a></code>
- <code><a href="./src/resources/v1/private-markets/offerings.ts">MetricValueType</a></code>
- <code><a href="./src/resources/v1/private-markets/offerings.ts">NdaAgreementResource</a></code>
- <code><a href="./src/resources/v1/private-markets/offerings.ts">OfferingCard</a></code>
- <code><a href="./src/resources/v1/private-markets/offerings.ts">OfferingCardList</a></code>
- <code><a href="./src/resources/v1/private-markets/offerings.ts">OfferingClass</a></code>
- <code><a href="./src/resources/v1/private-markets/offerings.ts">OfferingCompany</a></code>
- <code><a href="./src/resources/v1/private-markets/offerings.ts">OfferingDetail</a></code>
- <code><a href="./src/resources/v1/private-markets/offerings.ts">OfferingDocumentResource</a></code>
- <code><a href="./src/resources/v1/private-markets/offerings.ts">OfferingDocumentType</a></code>
- <code><a href="./src/resources/v1/private-markets/offerings.ts">OfferingHighlight</a></code>
- <code><a href="./src/resources/v1/private-markets/offerings.ts">OfferingKeyRisk</a></code>
- <code><a href="./src/resources/v1/private-markets/offerings.ts">OfferingParticipantResource</a></code>
- <code><a href="./src/resources/v1/private-markets/offerings.ts">OfferingSpv</a></code>
- <code><a href="./src/resources/v1/private-markets/offerings.ts">ParticipantRole</a></code>
- <code><a href="./src/resources/v1/private-markets/offerings.ts">SpvStatus</a></code>
- <code><a href="./src/resources/v1/private-markets/offerings.ts">ValuationBasis</a></code>
- <code><a href="./src/resources/v1/private-markets/offerings.ts">OfferingGetOfferingByIDResponse</a></code>
- <code><a href="./src/resources/v1/private-markets/offerings.ts">OfferingGetOfferingsResponse</a></code>

Methods:

- <code title="get /v1/private-markets/offerings/{offering_id}">client.v1.privateMarkets.offerings.<a href="./src/resources/v1/private-markets/offerings.ts">getOfferingByID</a>(offeringID, { ...params }) -> OfferingGetOfferingByIDResponse</code>
- <code title="get /v1/private-markets/offerings">client.v1.privateMarkets.offerings.<a href="./src/resources/v1/private-markets/offerings.ts">getOfferings</a>({ ...params }) -> OfferingGetOfferingsResponse</code>

## Screener

Types:

- <code><a href="./src/resources/v1/screener.ts">Catalog</a></code>
- <code><a href="./src/resources/v1/screener.ts">Combination</a></code>
- <code><a href="./src/resources/v1/screener.ts">CreateScreenerRequest</a></code>
- <code><a href="./src/resources/v1/screener.ts">Enums</a></code>
- <code><a href="./src/resources/v1/screener.ts">FieldColumns</a></code>
- <code><a href="./src/resources/v1/screener.ts">FieldKind</a></code>
- <code><a href="./src/resources/v1/screener.ts">FieldLookback</a></code>
- <code><a href="./src/resources/v1/screener.ts">FieldPeriod</a></code>
- <code><a href="./src/resources/v1/screener.ts">FieldRef</a></code>
- <code><a href="./src/resources/v1/screener.ts">FieldType</a></code>
- <code><a href="./src/resources/v1/screener.ts">FilterOpSpec</a></code>
- <code><a href="./src/resources/v1/screener.ts">FilterOperator</a></code>
- <code><a href="./src/resources/v1/screener.ts">FilterValue</a></code>
- <code><a href="./src/resources/v1/screener.ts">Modifier</a></code>
- <code><a href="./src/resources/v1/screener.ts">ModifierArg</a></code>
- <code><a href="./src/resources/v1/screener.ts">ModifierDef</a></code>
- <code><a href="./src/resources/v1/screener.ts">ModifierOp</a></code>
- <code><a href="./src/resources/v1/screener.ts">OperatorArg</a></code>
- <code><a href="./src/resources/v1/screener.ts">Pagination</a></code>
- <code><a href="./src/resources/v1/screener.ts">PaginationParams</a></code>
- <code><a href="./src/resources/v1/screener.ts">PatchScreenerRequest</a></code>
- <code><a href="./src/resources/v1/screener.ts">Rules</a></code>
- <code><a href="./src/resources/v1/screener.ts">ScreenerColumn</a></code>
- <code><a href="./src/resources/v1/screener.ts">ScreenerEntry</a></code>
- <code><a href="./src/resources/v1/screener.ts">ScreenerEntryList</a></code>
- <code><a href="./src/resources/v1/screener.ts">ScreenerRow</a></code>
- <code><a href="./src/resources/v1/screener.ts">ScreenerRowList</a></code>
- <code><a href="./src/resources/v1/screener.ts">ScreenerSearchRequest</a></code>
- <code><a href="./src/resources/v1/screener.ts">SearchFilter</a></code>
- <code><a href="./src/resources/v1/screener.ts">SortSpec</a></code>
- <code><a href="./src/resources/v1/screener.ts">Variable</a></code>
- <code><a href="./src/resources/v1/screener.ts">VariableDef</a></code>
- <code><a href="./src/resources/v1/screener.ts">ScreenerCreateScreenerResponse</a></code>
- <code><a href="./src/resources/v1/screener.ts">ScreenerGetScreenerByIDResponse</a></code>
- <code><a href="./src/resources/v1/screener.ts">ScreenerGetScreenerCatalogResponse</a></code>
- <code><a href="./src/resources/v1/screener.ts">ScreenerGetScreenersResponse</a></code>
- <code><a href="./src/resources/v1/screener.ts">ScreenerPatchScreenerResponse</a></code>
- <code><a href="./src/resources/v1/screener.ts">ScreenerReplaceScreenerResponse</a></code>
- <code><a href="./src/resources/v1/screener.ts">ScreenerSearchScreenerResponse</a></code>

Methods:

- <code title="post /v1/saved-screeners">client.v1.screener.<a href="./src/resources/v1/screener.ts">createScreener</a>({ ...params }) -> ScreenerCreateScreenerResponse</code>
- <code title="delete /v1/saved-screeners/{screener_id}">client.v1.screener.<a href="./src/resources/v1/screener.ts">deleteScreener</a>(screenerID) -> void</code>
- <code title="get /v1/saved-screeners/{screener_id}">client.v1.screener.<a href="./src/resources/v1/screener.ts">getScreenerByID</a>(screenerID) -> ScreenerGetScreenerByIDResponse</code>
- <code title="get /v1/screener/catalog">client.v1.screener.<a href="./src/resources/v1/screener.ts">getScreenerCatalog</a>() -> ScreenerGetScreenerCatalogResponse</code>
- <code title="get /v1/saved-screeners">client.v1.screener.<a href="./src/resources/v1/screener.ts">getScreeners</a>() -> ScreenerGetScreenersResponse</code>
- <code title="patch /v1/saved-screeners/{screener_id}">client.v1.screener.<a href="./src/resources/v1/screener.ts">patchScreener</a>(screenerID, { ...params }) -> ScreenerPatchScreenerResponse</code>
- <code title="put /v1/saved-screeners/{screener_id}">client.v1.screener.<a href="./src/resources/v1/screener.ts">replaceScreener</a>(screenerID, { ...params }) -> ScreenerReplaceScreenerResponse</code>
- <code title="post /v1/screener">client.v1.screener.<a href="./src/resources/v1/screener.ts">searchScreener</a>({ ...params }) -> ScreenerSearchScreenerResponse</code>

## Watchlist

Types:

- <code><a href="./src/resources/v1/watchlist.ts">AddWatchlistItemData</a></code>
- <code><a href="./src/resources/v1/watchlist.ts">AddWatchlistItemRequest</a></code>
- <code><a href="./src/resources/v1/watchlist.ts">CreateWatchlistRequest</a></code>
- <code><a href="./src/resources/v1/watchlist.ts">WatchlistDetail</a></code>
- <code><a href="./src/resources/v1/watchlist.ts">WatchlistEntry</a></code>
- <code><a href="./src/resources/v1/watchlist.ts">WatchlistEntryList</a></code>
- <code><a href="./src/resources/v1/watchlist.ts">WatchlistItemEntry</a></code>
- <code><a href="./src/resources/v1/watchlist.ts">WatchlistAddWatchlistItemResponse</a></code>
- <code><a href="./src/resources/v1/watchlist.ts">WatchlistCreateWatchlistResponse</a></code>
- <code><a href="./src/resources/v1/watchlist.ts">WatchlistDeleteWatchlistResponse</a></code>
- <code><a href="./src/resources/v1/watchlist.ts">WatchlistDeleteWatchlistItemResponse</a></code>
- <code><a href="./src/resources/v1/watchlist.ts">WatchlistGetWatchlistByIDResponse</a></code>
- <code><a href="./src/resources/v1/watchlist.ts">WatchlistGetWatchlistsResponse</a></code>

Methods:

- <code title="post /v1/watchlists/{watchlist_id}/items">client.v1.watchlist.<a href="./src/resources/v1/watchlist.ts">addWatchlistItem</a>(watchlistID, { ...params }) -> WatchlistAddWatchlistItemResponse</code>
- <code title="post /v1/watchlists">client.v1.watchlist.<a href="./src/resources/v1/watchlist.ts">createWatchlist</a>({ ...params }) -> WatchlistCreateWatchlistResponse</code>
- <code title="delete /v1/watchlists/{watchlist_id}">client.v1.watchlist.<a href="./src/resources/v1/watchlist.ts">deleteWatchlist</a>(watchlistID) -> WatchlistDeleteWatchlistResponse</code>
- <code title="delete /v1/watchlists/{watchlist_id}/items/{item_id}">client.v1.watchlist.<a href="./src/resources/v1/watchlist.ts">deleteWatchlistItem</a>(itemID, { ...params }) -> WatchlistDeleteWatchlistItemResponse</code>
- <code title="get /v1/watchlists/{watchlist_id}">client.v1.watchlist.<a href="./src/resources/v1/watchlist.ts">getWatchlistByID</a>(watchlistID) -> WatchlistGetWatchlistByIDResponse</code>
- <code title="get /v1/watchlists">client.v1.watchlist.<a href="./src/resources/v1/watchlist.ts">getWatchlists</a>({ ...params }) -> WatchlistGetWatchlistsResponse</code>
