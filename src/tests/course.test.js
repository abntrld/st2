const request = require('supertest');
const app = require('../app');

let courseId;

describe('Courses API', () => {

    test('Create course', async () => {
        const res = await request(app).post('/courses').send({
            course_name: 'Databases',
            instructor: 'Dr. Smith',
            credit_hours: 3
        });

        expect(res.statusCode).toBe(201);
        courseId = res.body.id;
    });

    test('Get all courses', async () => {
        const res = await request(app).get('/courses');
        expect(res.statusCode).toBe(200);
    });

    test('Get course by id', async () => {
        const res = await request(app).get(`/courses/${courseId}`);
        expect(res.statusCode).toBe(200);
    });

    test('Update course', async () => {
        const res = await request(app)
            .put(`/courses/${courseId}`)
            .send({
                course_name: 'Advanced DB',
                instructor: 'Dr. John',
                credit_hours: 4
            });

        expect(res.statusCode).toBe(200);
    });

    test('Delete course', async () => {
        const res = await request(app).delete(`/courses/${courseId}`);
        expect(res.statusCode).toBe(200);
    });

    test('Get non-existing course', async () => {
        const res = await request(app).get('/courses/999999');
        expect(res.statusCode).toBe(404);
    });

    test('Create course invalid credit hours', async () => {
        const res = await request(app).post('/courses').send({
            course_name: 'Test',
            instructor: 'Test',
            credit_hours: -1
        });

        expect(res.statusCode).toBeGreaterThanOrEqual(400);
    });
});