const request = require('supertest');
const app = require('../config/server');
const User = require('../models/User');

describe('User Controller', () => {
    beforeAll(async () => {
        await User.deleteMany(); // Clean up before tests
    });

    it('should create a new user', async () => {
        const response = await request(app)
            .post('/api/users')
            .send({
                username: 'testuser',
                email: 'test@example.com',
                password: 'password123',
            });
        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe('User created successfully');
    });

    it('should fetch a user by ID', async () => {
        const user = await User.findOne({ email: 'test@example.com' });
        const response = await request(app).get(`/api/users/${user._id}`);
        expect(response.statusCode).toBe(200);
        expect(response.body.username).toBe('testuser');
    });

    // Add more tests for update and delete operations
});