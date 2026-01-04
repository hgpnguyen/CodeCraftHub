const request = require('supertest');
const app = require('../config/server');
const User = require('../models/User');

describe('Auth Controller', () => {
    beforeAll(async () => {
        await User.deleteMany(); // Clean up before tests
        await User.create({
            username: 'testuser',
            email: 'test@example.com',
            password: 'password123',
        });
    });

    it('should login a user', async () => {
        const response = await request(app)
            .post('/api/auth/login')
            .send({
                email: 'test@example.com',
                password: 'password123',
            });
        expect(response.statusCode).toBe(200);
        expect(response.body.token).toBeDefined();
    });

    it('should not login with invalid credentials', async () => {
        const response = await request(app)
            .post('/api/auth/login')
            .send({
                email: 'test@example.com',
                password: 'wrongpassword',
            });
        expect(response.statusCode).toBe(401);
        expect(response.body.message).toBe('Invalid email or password');
    });
});