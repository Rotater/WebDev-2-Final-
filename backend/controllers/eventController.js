// controllers/eventController.js — CRUD logic for Events
const { Event } = require('../models/models');

// ── GET /api/events ──────────────────────────────────────────────────────────
// Returns all events sorted by startTime ascending
const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ startTime: 1 });
    res.status(200).json(events);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch events', error: err.message });
  }
};

// ── GET /api/events/upcoming ─────────────────────────────────────────────────
// Returns events whose endTime is in the future, sorted by startTime
const getUpcomingEvents = async (req, res) => {
  try {
    const now = new Date();
    const events = await Event.find({ endTime: { $gt: now } }).sort({ startTime: 1 });
    res.status(200).json(events);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch upcoming events', error: err.message });
  }
};

// ── GET /api/events/past ─────────────────────────────────────────────────────
// Returns events whose endTime has already passed, sorted by startTime descending
const getPastEvents = async (req, res) => {
  try {
    const now = new Date();
    const events = await Event.find({ endTime: { $lte: now } }).sort({ startTime: -1 });
    res.status(200).json(events);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch past events', error: err.message });
  }
};

// ── GET /api/events/:id ──────────────────────────────────────────────────────
// Returns a single event by its MongoDB _id
const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    res.status(200).json(event);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch event', error: err.message });
  }
};

// ── POST /api/events ─────────────────────────────────────────────────────────
// Creates a new event
const createEvent = async (req, res) => {
  try {
    const { title, description, location, startTime, endTime, status } = req.body;

    const newEvent = new Event({
      title,
      description,
      location,
      startTime: new Date(startTime),
      endTime: new Date(endTime),
      status,
    });

    const savedEvent = await newEvent.save();
    res.status(201).json(savedEvent);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error', error: err.message });
    }
    res.status(500).json({ message: 'Failed to create event', error: err.message });
  }
};

// ── PUT /api/events/:id ──────────────────────────────────────────────────────
// Updates an existing event by its MongoDB _id
const updateEvent = async (req, res) => {
  try {
    const { title, description, location, startTime, endTime, status } = req.body;

    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      {
        title,
        description,
        location,
        startTime: new Date(startTime),
        endTime: new Date(endTime),
        status,
      },
      { new: true, runValidators: true } // return updated doc and run schema validators
    );

    if (!updatedEvent) {
      return res.status(404).json({ message: 'Event not found' });
    }

    res.status(200).json(updatedEvent);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error', error: err.message });
    }
    res.status(500).json({ message: 'Failed to update event', error: err.message });
  }
};

// ── DELETE /api/events/:id ───────────────────────────────────────────────────
// Deletes an event by its MongoDB _id
const deleteEvent = async (req, res) => {
  try {
    const deletedEvent = await Event.findByIdAndDelete(req.params.id);

    if (!deletedEvent) {
      return res.status(404).json({ message: 'Event not found' });
    }

    res.status(200).json({ message: 'Event deleted successfully', event: deletedEvent });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete event', error: err.message });
  }
};

module.exports = {
  getAllEvents,
  getUpcomingEvents,
  getPastEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
};