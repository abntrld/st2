const pool = require('../db');

const isValidGrade = (g) => g === undefined || (g >= 0 && g <= 100);

const enrollStudent = async (req, res) => {
  try {
    const studentId = req.body.studentId || req.body.student_id;
    const courseId = req.body.courseId || req.body.course_id;

    if (!studentId || !courseId) {
      return res.status(400).json({ error: 'studentId and courseId required' });
    }

    const result = await pool.query(
      'INSERT INTO enrollments (student_id, course_id) VALUES ($1, $2) RETURNING *',
      [studentId, courseId]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getAllEnrollments = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        e.id,
        s.name AS student_name,
        c.course_name,
        e.assignment1,
        e.assignment2,
        e.midterm_exam,
        e.final_exam,
        e.final_project
      FROM enrollments e
      JOIN students s ON e.student_id = s.id
      JOIN courses c ON e.course_id = c.id
      ORDER BY e.id
    `);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateGrades = async (req, res) => {
  try {
    const {
      assignment1,
      assignment2,
      midterm_exam,
      final_exam,
      final_project
    } = req.body;

    const grades = [assignment1, assignment2, midterm_exam, final_exam, final_project];

    for (let g of grades) {
      if (!isValidGrade(g)) {
        return res.status(400).json({ error: 'Grades must be between 0 and 100' });
      }
    }

    const result = await pool.query(
      `UPDATE enrollments
       SET assignment1=$1,
           assignment2=$2,
           midterm_exam=$3,
           final_exam=$4,
           final_project=$5
       WHERE id=$6
       RETURNING *`,
      [assignment1, assignment2, midterm_exam, final_exam, final_project, req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Enrollment not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getGrades = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT
         assignment1,
         assignment2,
         midterm_exam,
         final_exam,
         final_project
       FROM enrollments
       WHERE id = $1`,
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Enrollment not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getFinalGrade = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM enrollments WHERE id = $1',
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Enrollment not found' });
    }

    const e = result.rows[0];

    const finalGrade =
      Number(e.assignment1) * 0.15 +
      Number(e.assignment2) * 0.15 +
      Number(e.midterm_exam) * 0.30 +
      Number(e.final_exam) * 0.30 +
      Number(e.final_project) * 0.10;

    res.json({
      enrollment_id: e.id,
      finalGrade: Number(finalGrade.toFixed(2))
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteEnrollment = async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM enrollments WHERE id = $1 RETURNING *',
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Enrollment not found' });
    }

    res.json({ message: 'Enrollment deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  enrollStudent,
  getAllEnrollments,
  updateGrades,
  getGrades,
  getFinalGrade,
  deleteEnrollment
};