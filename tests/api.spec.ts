import { test, expect } from '@playwright/test';

const BASE = 'https://jsonplaceholder.typicode.com';

test('GET a post returns the correct data', async ({ request }) => {
  const res = await request.get(`${BASE}/posts/1`);

  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('application/json');

  const body = await res.json();
  expect(body.id).toBe(1);
  expect(body).toHaveProperty('title');
});

test('POST creates a new post', async ({ request }) => {
  const res = await request.post(`${BASE}/posts`, {
    data: { title: 'Transfer test', body: 'Paid', userId: 1 },
  });

  expect(res.status()).toBe(201);
  const body = await res.json();
  expect(body.title).toBe('Transfer test');
  expect(body.id).toBeDefined();
});

test('GET a missing post returns 404', async ({ request }) => {
  const res = await request.get(`${BASE}/posts/99999`);
  expect(res.status()).toBe(404);
});