import { test, expect } from '@playwright/test';
import { StatusCodes } from 'http-status-codes';

test.describe('User Management API', () => {
    let userId: string;

    test('POST /users creates a new user', async ({ request }) => {
        const response = await request.post('/users');
        expect(response.status()).toBe(StatusCodes.CREATED);

        const user = await response.json();
        expect(user).toHaveProperty('id');
        expect(user).toHaveProperty('name');
        expect(user).toHaveProperty('email');
        expect(user).toHaveProperty('phone');
        userId = user.id;
    });

    test('GET /users returns multiple users', async ({ request }) => {
        await request.post('/users');
        const response = await request.get('/users');
        expect(response.status()).toBe(StatusCodes.OK);

        const list = await response.json();
        expect(list.length).toBeGreaterThanOrEqual(2);
    });

    test('GET /users/:id returns user by ID', async ({ request }) => {
        const response = await request.get(`/users/${userId}`);
        expect(response.status()).toBe(StatusCodes.OK);
        expect((await response.json()).id).toBe(userId);
    });

    test('DELETE /users/:id deletes user and returns data', async ({ request }) => {
        const response = await request.delete(`/users/${userId}`);
        expect(response.status()).toBe(StatusCodes.OK);
        expect((await response.json()).id).toBe(userId);
    });

    test('GET /users/:id returns 404 after deletion', async ({ request }) => {
        const response = await request.get(`/users/${userId}`);
        expect(response.status()).toBe(StatusCodes.NOT_FOUND);
    });
});
