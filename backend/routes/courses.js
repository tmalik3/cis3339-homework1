const express = require('express');
const mongoose = require('mongoose');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');

const router = express.Router();

const text = (value) => (typeof value === 'string' ? value.trim() : '');

// GET /api/courses
router.get('/', async (req, res) => {
  const courses = await Course.find().sort({ courseId: 1 });
  res.json(courses);
});

// POST /api/courses
router.post('/', async (req, res) => {
  const body = req.body || {};
  const data = { courseId: text(body.courseId), name: text(body.name) };
  if (!data.courseId || !data.name) {
    return res.status(400).json({ error: 'Course ID and course name are required.' });
  }
  if (await Course.exists({ courseId: data.courseId })) {
    return res.status(409).json({ error: `A course with ID ${data.courseId} already exists.` });
  }
  const course = await Course.create(data);
  res.status(201).json(course);
});

// DELETE /api/courses/:id  (cascades to enrollments)
router.delete('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid course id.' });
  }
  const course = await Course.findByIdAndDelete(req.params.id);
  if (!course) return res.status(404).json({ error: 'Course not found.' });
  const { deletedCount } = await Enrollment.deleteMany({ course: course._id });
  res.json({ message: 'Course deleted.', course, enrollmentsRemoved: deletedCount });
});

module.exports = router;
