// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import ClearStreet from '@clear-street/clearstreet';

const client = new ClearStreet({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource instrumentData', () => {
  test('getAllInstrumentEvents', async () => {
    const responsePromise = client.v1.instrumentData.getAllInstrumentEvents();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('getAllInstrumentEvents: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.v1.instrumentData.getAllInstrumentEvents(
        {
          event_types: ['EARNINGS'],
          from_date: 'from_date',
          instrument_ids: ['x'],
          market_cap: {
            gt: 0,
            gte: 0,
            lt: 0,
            lte: 0,
          },
          page_size: 1,
          page_token: 'U3RhaW5sZXNzIHJvY2tz',
          to_date: 'to_date',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(ClearStreet.NotFoundError);
  });

  test('getInstrumentAnalystConsensus', async () => {
    const responsePromise = client.v1.instrumentData.getInstrumentAnalystConsensus('x');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('getInstrumentAnalystConsensus: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.v1.instrumentData.getInstrumentAnalystConsensus(
        'x',
        { from: '2019-12-27', to: '2019-12-27' },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(ClearStreet.NotFoundError);
  });

  test('getInstrumentBalanceSheetStatements', async () => {
    const responsePromise = client.v1.instrumentData.getInstrumentBalanceSheetStatements('x');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('getInstrumentBalanceSheetStatements: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.v1.instrumentData.getInstrumentBalanceSheetStatements(
        'x',
        {
          from_date: 'from_date',
          page_size: 1,
          page_token: 'U3RhaW5sZXNzIHJvY2tz',
          to_date: 'to_date',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(ClearStreet.NotFoundError);
  });

  test('getInstrumentCashFlowStatements', async () => {
    const responsePromise = client.v1.instrumentData.getInstrumentCashFlowStatements('x');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('getInstrumentCashFlowStatements: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.v1.instrumentData.getInstrumentCashFlowStatements(
        'x',
        {
          from_date: 'from_date',
          page_size: 1,
          page_token: 'U3RhaW5sZXNzIHJvY2tz',
          to_date: 'to_date',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(ClearStreet.NotFoundError);
  });

  test('getInstrumentEarningsTranscripts', async () => {
    const responsePromise = client.v1.instrumentData.getInstrumentEarningsTranscripts('x');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('getInstrumentEarningsTranscripts: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.v1.instrumentData.getInstrumentEarningsTranscripts(
        'x',
        {
          date: {
            gt: 'gt',
            gte: 'gte',
            lt: 'lt',
            lte: 'lte',
          },
          event_date: '2019-12-27',
          page_size: 1,
          page_token: 'U3RhaW5sZXNzIHJvY2tz',
          period: 'Q1',
          year: 0,
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(ClearStreet.NotFoundError);
  });

  test('getInstrumentEvents', async () => {
    const responsePromise = client.v1.instrumentData.getInstrumentEvents('x');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('getInstrumentEvents: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.v1.instrumentData.getInstrumentEvents(
        'x',
        {
          event_types: ['EARNINGS'],
          from_date: 'from_date',
          to_date: 'to_date',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(ClearStreet.NotFoundError);
  });

  test('getInstrumentFundamentals', async () => {
    const responsePromise = client.v1.instrumentData.getInstrumentFundamentals('x');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('getInstrumentIncomeStatements', async () => {
    const responsePromise = client.v1.instrumentData.getInstrumentIncomeStatements('x');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('getInstrumentIncomeStatements: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.v1.instrumentData.getInstrumentIncomeStatements(
        'x',
        {
          from_date: 'from_date',
          page_size: 1,
          page_token: 'U3RhaW5sZXNzIHJvY2tz',
          to_date: 'to_date',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(ClearStreet.NotFoundError);
  });
});
