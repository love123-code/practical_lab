require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Setup in-memory MongoDB or connect to real MongoDB
async function startServer() {
  let mongoUri = process.env.MONGODB_URI;
  let mongod = null;

  // Use in-memory MongoDB if MONGODB_URI not provided or explicitly requested
  const useMemory = process.env.USE_IN_MEMORY === 'true' || !mongoUri;

  if (useMemory) {
    console.log('Using in-memory MongoDB...');
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mongodInstance = await MongoMemoryServer.create();
    mongoUri = mongodInstance.getUri();
    mongod = mongodInstance;
    console.log('In-memory MongoDB started');
  } else {
    console.log('Connecting to MongoDB at:', mongoUri);
  }

  // Connect to MongoDB
  try {
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }

  // Course Schema with validation
  const courseSchema = new mongoose.Schema({
    courseName: {
      type: String,
      required: [true, 'Course name is required'],
      trim: true,
      minlength: [1, 'Course name cannot be empty']
    },
    trainer: {
      type: String,
      required: [true, 'Trainer name is required'],
      trim: true,
      minlength: [1, 'Trainer name cannot be empty']
    },
    duration: {
      type: Number,
      required: [true, 'Duration is required'],
      min: [1, 'Duration must be greater than 0']
    },
    fees: {
      type: Number,
      required: [true, 'Fees are required'],
      min: [1, 'Fees must be greater than 0']
    }
  }, {
    timestamps: true
  });

  const Course = mongoose.model('Course', courseSchema);

  // Validation middleware
  const validateCourse = (req, res, next) => {
    const { courseName, trainer, duration, fees } = req.body;
    const errors = [];

    if (!courseName || typeof courseName !== 'string' || courseName.trim() === '') {
      errors.push('Course name is required and must be a non-empty string');
    }
    if (!trainer || typeof trainer !== 'string' || trainer.trim() === '') {
      errors.push('Trainer name is required and must be a non-empty string');
    }
    if (duration === undefined || duration === null || typeof duration !== 'number' || duration <= 0) {
      errors.push('Duration is required and must be a number greater than 0');
    }
    if (fees === undefined || fees === null || typeof fees !== 'number' || fees <= 0) {
      errors.push('Fees are required and must be a number greater than 0');
    }

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      });
    }
    next();
  };

  // API Routes

  // POST /courses - Create a new course
  app.post('/courses', validateCourse, async (req, res) => {
    try {
      const course = new Course(req.body);
      await course.save();
      res.status(201).json({
        success: true,
        message: 'Course created successfully',
        data: course
      });
    } catch (error) {
      console.error('Error creating course:', error);
      res.status(500).json({
        success: false,
        message: 'Error creating course',
        error: error.message
      });
    }
  });

  // GET /courses - Get all courses
  app.get('/courses', async (req, res) => {
    try {
      const courses = await Course.find().sort({ createdAt: -1 });
      res.json({
        success: true,
        count: courses.length,
        data: courses
      });
    } catch (error) {
      console.error('Error fetching courses:', error);
      res.status(500).json({
        success: false,
        message: 'Error fetching courses',
        error: error.message
      });
    }
  });

  // GET /courses/:id - Get a single course by ID
  app.get('/courses/:id', async (req, res) => {
    try {
      const course = await Course.findById(req.params.id);
      if (!course) {
        return res.status(404).json({
          success: false,
          message: 'Course not found'
        });
      }
      res.json({
        success: true,
        data: course
      });
    } catch (error) {
      console.error('Error fetching course:', error);
      if (error.name === 'CastError') {
        return res.status(400).json({
          success: false,
          message: 'Invalid course ID'
        });
      }
      res.status(500).json({
        success: false,
        message: 'Error fetching course',
        error: error.message
      });
    }
  });

  // PUT /courses/:id - Update a course
  app.put('/courses/:id', validateCourse, async (req, res) => {
    try {
      const course = await Course.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      );

      if (!course) {
        return res.status(404).json({
          success: false,
          message: 'Course not found'
        });
      }

      res.json({
        success: true,
        message: 'Course updated successfully',
        data: course
      });
    } catch (error) {
      console.error('Error updating course:', error);
      if (error.name === 'CastError') {
        return res.status(400).json({
          success: false,
          message: 'Invalid course ID'
        });
      }
      res.status(500).json({
        success: false,
        message: 'Error updating course',
        error: error.message
      });
    }
  });

  // DELETE /courses/:id - Delete a course
  app.delete('/courses/:id', async (req, res) => {
    try {
      const course = await Course.findByIdAndDelete(req.params.id);

      if (!course) {
        return res.status(404).json({
          success: false,
          message: 'Course not found'
        });
      }

      res.json({
        success: true,
        message: 'Course deleted successfully'
      });
    } catch (error) {
      console.error('Error deleting course:', error);
      if (error.name === 'CastError') {
        return res.status(400).json({
          success: false,
          message: 'Invalid course ID'
        });
      }
      res.status(500).json({
        success: false,
        message: 'Error deleting course',
        error: error.message
      });
    }
  });

  // GET /courses/cheap - Get courses with fees less than 5000 (Bonus)
  app.get('/courses/cheap', async (req, res) => {
    try {
      const courses = await Course.find({ fees: { $lt: 5000 } }).sort({ fees: 1 });
      res.json({
        success: true,
        count: courses.length,
        message: `Found ${courses.length} course(s) with fees less than 5000`,
        data: courses
      });
    } catch (error) {
      console.error('Error fetching cheap courses:', error);
      res.status(500).json({
        success: false,
        message: 'Error fetching cheap courses',
        error: error.message
      });
    }
  });

  // Error handling middleware
  app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? err.message : {}
    });
  });

  // 404 handler - must be after all routes
  app.use((req, res) => {
    res.status(404).json({
      success: false,
      message: 'Route not found'
    });
  });

  // Start server
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });

  // Store mongod reference for cleanup
  if (mongod) {
    process.on('SIGINT', async () => {
      await mongod.stop();
      process.exit(0);
    });
  }
}

// Start the application
startServer().catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

module.exports = app;
