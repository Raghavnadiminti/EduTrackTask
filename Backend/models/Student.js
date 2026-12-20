const mongoose = require('mongoose');

const VALID_CLASSES = ['XI', 'XII'];
const VALID_STREAMS = [
  'Science PCM',
  'Science PCB',
  'Commerce',
  'Arts/Humanities',
];

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
      minlength: [2, 'Student name must be at least 2 characters long'],
      maxlength: [100, 'Student name cannot exceed 100 characters'],
    },
    class: {
      type: String,
      required: [true, 'Class is required'],
      enum: {
        values: VALID_CLASSES,
        message: 'Class must be either XI or XII',
      },
    },
    stream: {
      type: String,
      required: [true, 'Stream is required'],
      enum: {
        values: VALID_STREAMS,
        message:
          'Stream must be Science PCM, Science PCB, Commerce, or Arts/Humanities',
      },
    },
    interests: {
      type: [String],
      default: [],
      validate: {
        validator: function (arr) {
          return Array.isArray(arr) && arr.every((item) => typeof item === 'string' && item.trim().length > 0);
        },
        message: 'Each interest must be a non-empty string',
      },
    },
  },
  {
    timestamps: true,
  }
);

studentSchema.index({ name: 'text' });

const Student = mongoose.model('Student', studentSchema);

module.exports = {
  Student,
  VALID_CLASSES,
  VALID_STREAMS,
};
