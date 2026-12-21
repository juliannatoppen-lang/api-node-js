import { test, expect } from '@playwright/test';
import { StatusCodes } from 'http-status-codes';

test('GET /users returns empty array initially', async ({ request }) => {
    const response = await request.get('/users');
    expect(response.status()).toBe(StatusCodes.OK);
    expect(await response.json()).toEqual([]);
});
