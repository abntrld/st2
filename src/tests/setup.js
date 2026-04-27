const pool = require('../src/db');

const cleanDB = async () => {
    await pool.query('DELETE FROM enrollment');
    await pool.query('DELETE FROM student');
    await pool.query('DELETE FROM course');
};

beforeAll(async () => {
    await cleanDB();
});

afterAll(async () => {
    await cleanDB();
});