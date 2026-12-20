const { Student, VALID_CLASSES, VALID_STREAMS } = require('../models/Student');

// Normalize interests array: trim, deduplicate, remove empties
const normalizeInterests = (interests) => {
  if (!Array.isArray(interests)) return [];
  const seen = new Set();
  const result = [];
  for (const item of interests) {
    if (typeof item === 'string') {
      const trimmed = item.trim();
      if (trimmed && !seen.has(trimmed.toLowerCase())) {
        seen.add(trimmed.toLowerCase());
        result.push(trimmed);
      }
    }
  }
  return result;
};

// @desc    Create a new student
// @route   POST /api/students
const createStudent = async (req, res, next) => {
  try {
    const { name, class: studentClass, stream, interests } = req.body;

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      res.status(400);
      throw new Error('Student name is required and must be at least 2 characters');
    }

    if (!studentClass || !VALID_CLASSES.includes(studentClass)) {
      res.status(400);
      throw new Error('Valid class (XI or XII) is required');
    }

    if (!stream || !VALID_STREAMS.includes(stream)) {
      res.status(400);
      throw new Error('Valid stream is required');
    }

    const trimmedName = name.trim();
    const existing = await Student.findOne({
      name: { $regex: new RegExp(`^${trimmedName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i') },
      class: studentClass,
      stream,
    });

    if (existing) {
      res.status(409);
      throw new Error('A student with this name, class, and stream already exists');
    }

    const student = await Student.create({
      name: trimmedName,
      class: studentClass,
      stream,
      interests: normalizeInterests(interests),
    });

    res.status(201).json({
      success: true,
      data: student,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all students (with optional search, class, stream filters)
// @route   GET /api/students
const getStudents = async (req, res, next) => {
  try {
    const { search, class: studentClass, stream } = req.query;
    const filter = {};

    if (search && typeof search === 'string' && search.trim()) {
      filter.name = { $regex: search.trim(), $options: 'i' };
    }

    if (studentClass && studentClass !== 'All') {
      filter.class = studentClass;
    }

    if (stream && stream !== 'All') {
      filter.stream = stream;
    }

    const students = await Student.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single student by ID
// @route   GET /api/students/:id
const getStudentById = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      res.status(404);
      throw new Error('Student not found');
    }

    res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a student
// @route   PUT /api/students/:id
const updateStudent = async (req, res, next) => {
  try {
    const { name, class: studentClass, stream, interests } = req.body;

    const student = await Student.findById(req.params.id);
    if (!student) {
      res.status(404);
      throw new Error('Student not found');
    }

    if (name !== undefined) {
      if (typeof name !== 'string' || name.trim().length < 2) {
        res.status(400);
        throw new Error('Student name must be at least 2 characters');
      }
      student.name = name.trim();
    }

    if (studentClass !== undefined) {
      if (!VALID_CLASSES.includes(studentClass)) {
        res.status(400);
        throw new Error('Valid class (XI or XII) is required');
      }
      student.class = studentClass;
    }

    if (stream !== undefined) {
      if (!VALID_STREAMS.includes(stream)) {
        res.status(400);
        throw new Error('Valid stream is required');
      }
      student.stream = stream;
    }

    if (interests !== undefined) {
      student.interests = normalizeInterests(interests);
    }

    const updatedStudent = await student.save();

    res.status(200).json({
      success: true,
      data: updatedStudent,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a student
// @route   DELETE /api/students/:id
const deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      res.status(404);
      throw new Error('Student not found');
    }

    res.status(200).json({
      success: true,
      message: 'Student deleted successfully',
      data: { id: req.params.id },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};
