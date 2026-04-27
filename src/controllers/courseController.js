const pool = require('../db.js');

const createCourse = async (req, res) => {
  try {
    const { course_name, instructor, credit_hours } = req.body;

    if (!course_name || !instructor || !credit_hours) {
      return res.status(400).json({ error: 'All course fields are required' });
    }

    if (credit_hours <= 0) {
      return res.status(400).json({ error: 'Credit hours must be greater than 0' });
    }

    const result = await pool.query(
      'INSERT INTO courses (course_name, instructor, credit_hours) VALUES ($1, $2, $3) RETURNING *',
      [course_name, instructor, credit_hours]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAllCourses = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM courses ORDER BY id');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getCourseById = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM courses WHERE id = $1', [
      req.params.id
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Course not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateCourse = async (req, res) => {
  try {
    const { course_name, instructor, credit_hours } = req.body;

    if (!course_name || !instructor || !credit_hours) {
      return res.status(400).json({ error: 'All course fields are required' });
    }

    const result = await pool.query(
      'UPDATE courses SET course_name = $1, instructor = $2, credit_hours = $3 WHERE id = $4 RETURNING *',
      [course_name, instructor, credit_hours, req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Course not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteCourse = async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM courses WHERE id = $1 RETURNING *',
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Course not found' });
    }

    res.json({ message: 'Course deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse
};