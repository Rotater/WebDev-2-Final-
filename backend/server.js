// server.js — manual HTTP server with port normalization and error handling
require('dotenv').config();
const http = require('http');
const app = require('./app');
const mongoose = require('mongoose');
 
// ── Port Normalization ──────────────────────────────────────────────────────
function normalizePort(val) {
  const port = parseInt(val, 10);
  if (isNaN(port)) return val;   // named pipe
  if (port >= 0) return port;    // port number
  return false;
}
 
const port = normalizePort(process.env.PORT || '3000');
app.set('port', port);
 
// ── MongoDB Connection ──────────────────────────────────────────────────────
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    server.listen(port);
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });
 
// ── HTTP Server ─────────────────────────────────────────────────────────────
const server = http.createServer(app);
 
// ── Event Listeners ─────────────────────────────────────────────────────────
server.on('error', onError);
server.on('listening', onListening);
 
function onError(error) {
  if (error.syscall !== 'listen') throw error;
 
  const bind = typeof port === 'string' ? `Pipe ${port}` : `Port ${port}`;
 
  switch (error.code) {
    case 'EACCES':
      console.error(`${bind} requires elevated privileges`);
      process.exit(1);
      break;
    case 'EADDRINUSE':
      console.error(`${bind} is already in use`);
      process.exit(1);
      break;
    default:
      throw error;
  }
}
 
function onListening() {
  const addr = server.address();
  const bind = typeof addr === 'string' ? `pipe ${addr}` : `port ${addr.port}`;
  console.log(`🚀 Server listening on ${bind}`);
}