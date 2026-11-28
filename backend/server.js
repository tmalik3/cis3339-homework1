const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const express = require('express');
const mongoose = require('mongoose');

const Student = require('./models/Student');
const Course = require('./models/Course');
const Enrollment = require('./models/Enrollment');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/cis3339_homework1';
const DIST_DIR = path.join(__dirname, '..', 'frontend', 'dist');

const app = express();
app.use(express.json());

// REST API
app.use('/api/students', require('./routes/students'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/enrollments', require('./routes/enrollments'));
app.use('/api', notFound);

// Production Vue build + history-mode fallback (so refreshing /courses etc. works)
if (fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
  app.use(express.static(DIST_DIR));
  app.use((req, res, next) => {
    if (req.method !== 'GET') return next();
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
} else {
  console.warn('frontend/dist not found. Run "npm run build" from the project root first.');
}

app.use(errorHandler);

async function start() {
  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    // Creates collections and unique indexes automatically on an empty database.
    await Promise.all([Student.init(), Course.init(), Enrollment.init()]);
    console.log(`Connected to MongoDB: ${mongoose.connection.name}`);
  } catch (error) {
    console.error(`Could not connect to MongoDB at ${MONGODB_URI}.`);
    console.error('Make sure MongoDB Community Edition is running locally.');
    console.error(error.message);
    process.exit(1);
  }

  const server = app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });

  const shutdown = async () => {
    server.close();
    await mongoose.disconnect();
    process.exit(0);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

start();
