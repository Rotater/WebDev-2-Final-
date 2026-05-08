# Event Planner — Backend API

Express/Node.js REST API for the MEAN stack Event Planner final project.

## Tech Stack
- Node.js + Express
- MongoDB + Mongoose
- CORS, dotenv

## Setup

```bash
npm install
cp .env.example .env   # add  MONGO_URI found in .env file
npm run seed           # populate sample data
npm run dev            # start with nodemon
```


## Folder Structure

```
backend/
├── controllers/
│   └── eventController.js
├── models/
│   └── models.js
├── routes/
│   └── router.js
├── app.js
├── server.js
└── seed.js
```


## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/events` | All events sorted by startTime |
| GET | `/api/events/upcoming` | Events with endTime in the future |
| GET | `/api/events/past` | Events with endTime in the past |
| GET | `/api/events/:id` | Single event by ID |
| POST | `/api/events` | Create a new event |
| PUT | `/api/events/:id` | Update an event |
| DELETE | `/api/events/:id` | Delete an event |

## Event Object

```json
{
  "_id": "...",
  "title": "Team Meeting",
  "description": "Optional description",
  "location": "Room 101",
  "startTime": "2025-05-10T14:00:00.000Z",
  "endTime": "2025-05-10T15:00:00.000Z",
  "status": "going",
  "eventState": "upcoming",
  "createdAt": "...",
  "updatedAt": "..."
}
```

`status` options: `going` | `not going` | `maybe` | `pending`  
`eventState` (virtual): `upcoming` | `ongoing` | `past`
