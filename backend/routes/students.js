const express = require('express');
const mongoose = require('mongoose');
const Student = require('../models/Student');
const Enrollment = require('../models/Enrollment');

const router = express.Router();

const text = (value) => (typeof value === 'string' ? value.trim() : typeof value === 'number' ? String(value) : '');
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/students?search=term  (matches name or student ID, case-insensitive)
router.get('/', async (req, res) => {
  const search = text(req.query.search);
  const filter = {};
  if (search) {
    const rx = new RegExp(escapeRegex(search), 'i');
    filter.$or = [{ name: rx }, { studentId: rx }];
  }
  const students = await Student.find(filter).sort({ name: 1 });
  res.json(students);
});

// POST /api/students
router.post('/', async (req, res) => {
  const body = req.body || {};
  const data = {
    name: text(body.name),
    studentId: text(body.studentId),
    phone: text(body.phone),
    zip: text(body.zip),
  };
  if (!data.name || !data.studentId || !data.phone || !data.zip) {
    return res.status(400).json({ error: 'Name, student ID, phone, and ZIP are all required.' });
  }
  if (await Student.exists({ studentId: data.studentId })) {
    return res.status(409).json({ error: `A student with ID ${data.studentId} already exists.` });
  }
  const student = await Student.create(data);
  res.status(201).json(student);
});

// DELETE /api/students/:id  (cascades to enrollments)
router.delete('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid student id.' });
  }
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ error: 'Student not found.' });
  const { deletedCount } = await Enrollment.deleteMany({ student: student._id });
  res.json({ message: 'Student deleted.', student, enrollmentsRemoved: deletedCount });
});

module.exports = router;
