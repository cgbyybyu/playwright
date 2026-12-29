import { test, expect } from '@playwright/test';
import expectedJson from './data/getProduct1Expected.json';

test('C00000001 - GET product by id returns JSON with core fields', async ({ request }) => {
  const response = await request.get('/products/1');
  const actualJson = await response.json();
  const expectedReviews = expectedJson.reviews.map((review) => ({
    ...review,
    date: expect.any(String),
  }));

  expect(response.status()).toBe(200);
  console.log('Expected JSON:\n', JSON.stringify(expectedJson, null, 2));
  console.log('Response JSON:\n', JSON.stringify(actualJson, null, 2));
  expect(actualJson).toEqual(expect.objectContaining({
    ...expectedJson,
    id: expect.any(Number),
    title: expect.any(String),
    price: expect.any(Number),
    reviews: expectedReviews,
  }));
  // expect(actualJson).toEqual(expectedJson);
});
