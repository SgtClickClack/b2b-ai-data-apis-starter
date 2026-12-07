import assert from 'node:assert/strict';
import test from 'node:test';
import { IrrigatingApiError, IrrigatingClient } from '../dist/index.js';

test('IrrigatingClient sends X-API-Key and serializes query params', async () => {
  const calls = [];
  const mockFetch = async (url, init) => {
    calls.push({ url, init });
    return new Response(JSON.stringify({ pass: true, abn: '53102443916' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  };

  const client = new IrrigatingClient('kb_free_test_123', {
    baseUrl: 'https://irrigatingintelligence.com/',
    fetchImpl: mockFetch,
  });

  const data = await client.auKyb({ abn: '53102443916', includeTenders: true, q: '' });
  assert.equal(data.pass, true);
  assert.equal(calls.length, 1);
  assert.equal(
    calls[0].url,
    'https://irrigatingintelligence.com/api/au-kyb?abn=53102443916&includeTenders=true'
  );
  assert.equal(calls[0].init.headers['X-API-Key'], 'kb_free_test_123');
});

test('IrrigatingClient throws IrrigatingApiError on non-2xx', async () => {
  const mockFetch = async () =>
    new Response(JSON.stringify({ error: 'Unauthorized key' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });

  const client = new IrrigatingClient('kb_free_bad', { fetchImpl: mockFetch });
  await assert.rejects(
    () => client.secFormD({ days: 7 }),
    (err) => err instanceof IrrigatingApiError && err.status === 401 && err.message === 'Unauthorized key'
  );
});

test('IrrigatingClient status skips X-API-Key header', async () => {
  const calls = [];
  const mockFetch = async (url, init) => {
    calls.push({ url, init });
    return new Response(JSON.stringify({ overallStatus: 'operational' }), { status: 200 });
  };
  const client = new IrrigatingClient('kb_live_abc', { fetchImpl: mockFetch });
  const status = await client.status();
  assert.equal(status.overallStatus, 'operational');
  assert.equal(calls[0].init.headers['X-API-Key'], undefined);
});
