const request = require('supertest');
const app = require('../app');

let studentId;

describe('Students API', () => {

    test('Create student', async () => {
        const res = await request(app).post('/students').send({
            name: 'Test User',
            email: 'test@mail.com'
        });

        expect(res.statusCode).toBe(201);
        expect(res.body.id).toBeDefined();
        studentId = res.body.id;
    });

    test('Get all students', async () => {
        const res = await request(app).get('/students');
        expect(res.statusCode).toBe(200);
    });

    test('Get student by id', async () => {
        const res = await request(app).get(`/students/${studentId}`);
        expect(res.statusCode).toBe(200);
    });

    test('Update student', async () => {
        const res = await request(app)
            .put(`/students/${studentId}`)
            .send({
                name: 'Updated User',
                email: 'updated@mail.com'
            });

        expect(res.statusCode).toBe(200);
    });

    test('Delete student', async () => {
        const res = await request(app).delete(`/students/${studentId}`);
        expect(res.statusCode).toBe(200);
    });

    test('Get non-existing student', async () => {
        const res = await request(app).get('/students/999999');
        expect(res.statusCode).toBe(404);
    });

    test('Create student with empty body', async () => {
        const res = await request(app).post('/students').send({});
        expect(res.statusCode).toBeGreaterThanOrEqual(400);
    });

});