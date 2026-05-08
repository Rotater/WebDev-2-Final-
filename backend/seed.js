// seed.js — Populates MongoDB with sample event data for testing
require('dotenv').config();
const mongoose = require('mongoose');
const { Event } = require('./models/models');

const now = new Date();

// Helper: offset hours from now
const hoursFromNow = (h) => new Date(now.getTime() + h * 60 * 60 * 1000);
const daysFromNow  = (d) => hoursFromNow(d * 24);

const seedEvents = [
  // ── Past Events ────────────────────────────────────────────────────────────
  {
    title: 'Team Kickoff Meeting',
    description: 'Initial team sync to align on the project scope and timeline.',
    location: 'Conference Room A',
    startTime: daysFromNow(-10),
    endTime:   new Date(daysFromNow(-10).getTime() + 60 * 60 * 1000), // +1 hr
    status: 'going',
  },
  {
    title: 'Database Design Workshop',
    description: 'Deep-dive into schema modeling with Mongoose.',
    location: 'Room 204, Tech Building',
    startTime: daysFromNow(-5),
    endTime:   new Date(daysFromNow(-5).getTime() + 2 * 60 * 60 * 1000), // +2 hrs
    status: 'going',
  },
  {
    title: 'Dentist Appointment',
    description: 'Annual check-up.',
    location: 'Springfield Dental Clinic',
    startTime: daysFromNow(-2),
    endTime:   new Date(daysFromNow(-2).getTime() + 30 * 60 * 1000), // +30 min
    status: 'going',
  },

  // ── Ongoing Event (starts before now, ends after now) ─────────────────────
  {
    title: 'Study Hall Session',
    description: 'Open collaborative coding and studying session.',
    location: 'Library, Floor 3',
    startTime: hoursFromNow(-1),
    endTime:   hoursFromNow(2),
    status: 'going',
  },

  // ── Upcoming Events ────────────────────────────────────────────────────────
  {
    title: 'Frontend Sprint Review',
    description: 'Demo of Angular components built this sprint.',
    location: 'Zoom',
    startTime: hoursFromNow(3),
    endTime:   new Date(hoursFromNow(3).getTime() + 90 * 60 * 1000), // +1.5 hrs
    status: 'going',
  },
  {
    title: 'Project Presentation',
    description: 'Final team presentation for Web Dev II. Record on Zoom and upload to YouTube.',
    location: 'Main Hall, Room 101',
    startTime: daysFromNow(3),
    endTime:   new Date(daysFromNow(3).getTime() + 2 * 60 * 60 * 1000), // +2 hrs
    status: 'going',
  },
  {
    title: 'Team Dinner',
    description: 'Celebrate finishing the project!',
    location: 'Olive Garden on Main St',
    startTime: daysFromNow(4),
    endTime:   new Date(daysFromNow(4).getTime() + 2 * 60 * 60 * 1000),
    status: 'maybe',
  },
  {
    title: 'Doctor Appointment',
    description: '',
    location: 'Columbia Medical Center',
    startTime: daysFromNow(7),
    endTime:   new Date(daysFromNow(7).getTime() + 45 * 60 * 1000), // +45 min
    status: 'going',
  },
  {
    title: 'Concert — Local Bands Night',
    description: 'Live music at the downtown venue.',
    location: 'Blue Note, Columbia MO',
    startTime: daysFromNow(10),
    endTime:   new Date(daysFromNow(10).getTime() + 3 * 60 * 60 * 1000),
    status: 'not going',
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing events
    await Event.deleteMany({});
    console.log('🗑️  Cleared existing events');

    // Insert seed data
    const inserted = await Event.insertMany(seedEvents);
    console.log(`🌱 Seeded ${inserted.length} events successfully`);

    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
}

seed();