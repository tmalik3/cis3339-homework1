const express = require('express');
const mongoose = require('mongoose');
const Student = require('../models/Student');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');

const router = express.Router();

// GET /api/enrollments?course=<courseObjectId>  -> roster with student details
router.get('/', async (req, res) => {
  const filter = {};
  if (req.query.course !== undefined) {
    if (!mongoose.isValidObjectId(req.query.course)) {
      return res.status(400).json({ error: 'Invalid course id.' });
    }
    filter.course = req.query.course;
  }
  const enrollments = await Enrollment.find(filter)
    .populate('student')
    .populate('course')
    .sort({ createdAt: 1 });
  res.json(enrollments);
});

// POST /api/enrollments { student, course }
router.post('/', async (req, res) => {
  const { student, course } = req.body || {};
  if (!student || !course) {
    return res.status(400).json({ error: 'Both a student and a course are required.' });
  }
  if (!mongoose.isValidObjectId(student) || !mongoose.isValidObjectId(course)) {
    return res.status(400).json({ error: 'Invalid student or course id.' });
  }
  const [studentDoc, courseDoc] = await Promise.all([Student.findById(student), Course.findById(course)]);
  if (!studentDoc) return res.status(404).json({ error: 'Student not found.' });
  if (!courseDoc) return res.status(404).json({ error: 'Course not found.' });

  if (await Enrollment.exists({ student, course })) {
    return res
      .status(409)
      .json({ error: `${studentDoc.name} is already enrolled in ${courseDoc.courseId}.` });
  }
  const enrollment = await Enrollment.create({ student, course });
  res.status(201).json(await enrollment.populate(['student', 'course']));
});

module.exports = router;
