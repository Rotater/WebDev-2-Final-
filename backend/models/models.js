// models/models.js — All Mongoose schemas defined here
const mongoose = require('mongoose');

// ── Event Schema ─────────────────────────────────────────────────────────────
const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Event title is required'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    location: {
      type: String,
      trim: true,
      default: '',
    },
    startTime: {
      type: Date,
      required: [true, 'Start time is required'],
    },
    endTime: {
      type: Date,
      required: [true, 'End time is required'],
      validate: {
        validator: function (value) {
          return value > this.startTime;
        },
        message: 'End time must be after start time',
      },
    },
    status: {
      type: String,
      enum: ['going', 'not going', 'maybe', 'pending'],
      default: 'pending',
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt automatically
  }
);

// ── Virtual: determines if event is past, ongoing, or upcoming ───────────────
eventSchema.virtual('eventState').get(function () {
  const now = new Date();
  if (now > this.endTime) return 'past';
  if (now >= this.startTime && now <= this.endTime) return 'ongoing';
  return 'upcoming';
});

// Include virtuals when converting to JSON (for frontend)
eventSchema.set('toJSON', { virtuals: true });
eventSchema.set('toObject', { virtuals: true });

const Event = mongoose.model('Event', eventSchema);

// ── Export all models ─────────────────────────────────────────────────────────
module.exports = { Event };