const request = require('supertest');
const app = require('../app');

let studentId;
let courseId;
let enrollmentId;

describe('Enrollment API', () => {

    test('Create student + course', async () => {
        const s = await request(app).post('/students').send({
            name: 'Enroll User',
            email: 'enroll@mail.com'
        });

        const c = await request(app).post('/courses').send({
            course_name: 'Math',
            instructor: 'Teacher',
            credit_hours: 3
        });

        studentId = s.body.id;
        courseId = c.body.id;
    });

    test('Enroll student', async () => {
        const res = await request(app).post('/enrollments').send({
            student_id: studentId,
            course_id: courseId
        });

        expect(res.statusCode).toBe(201);
        enrollmentId = res.body.id;
    });

    test('Add grades', async () => {
        const res = await request(app)
            .put(`/enrollments/${enrollmentId}/grades`)
            .send({
                assignment1: 90,
                assignment2: 85,
                midterm_exam: 80,
                final_exam: 95,
                final_project: 100
            });

        expect(res.statusCode).toBe(200);
    });

    test('Retrieve course grades', async () => {
        const res = await request(app)
            .get(`/enrollments/${enrollmentId}/grades`);

        expect(res.statusCode).toBe(200);
        expect(res.body.assignment1).toBeDefined();
    });

    test('Get final grade', async () => {
        const res = await request(app)
            .get(`/enrollments/${enrollmentId}/final-grade`);

        expect(res.statusCode).toBe(200);
        expect(res.body.finalGrade).toBeDefined();
    });

    test('Validation - invalid grade not allowed', async () => {
        const res = await request(app)
            .put(`/enrollments/${enrollmentId}/grades`)
            .send({
                assignment1: 200 // invalid
            });

        expect([400, 500]).toContain(res.statusCode);
    });

    test('Get non-existing enrollment grades', async () => {
        const res = await request(app).get('/enrollments/999999/grades');
        expect(res.statusCode).toBe(404);
    });

    test('Get invalid enrollment', async () => {
        const res = await request(app).get('/enrollments/99999/grades');
        expect(res.statusCode).toBe(404);
    });


});