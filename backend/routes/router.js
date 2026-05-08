// routes/router.js — All API routes defined and imported here
const express = require('express');
const router = express.Router();
const {
  getAllEvents,
  getUpcomingEvents,
  getPastEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} = require('../controllers/eventController');

// ── Event Routes ─────────────────────────────────────────────────────────────

// GET  /api/events           → all events sorted by startTime
router.get('/events', getAllEvents);

// GET  /api/events/upcoming  → events with endTime in the future
router.get('/events/upcoming', getUpcomingEvents);

// GET  /api/events/past      → events with endTime in the past
router.get('/events/past', getPastEvents);

// GET  /api/events/:id       → single event by ID
router.get('/events/:id', getEventById);

// POST /api/events           → create a new event
router.post('/events', createEvent);

// PUT  /api/events/:id       → update an event by ID
router.put('/events/:id', updateEvent);

// DELETE /api/events/:id     → delete an event by ID
router.delete('/events/:id', deleteEvent);

module.exports = router;