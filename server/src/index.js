import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import app from './app.js';
import { connectDB } from './config/db.js';
import { config } from './config/env.js';
import { registerSockets } from './sockets/index.js';
import { buildRecommendationIndex } from './services/recommendationIndex.js';

async function start() {
  try {
    await connectDB(config.mongoUri);

    const server = http.createServer(app);
    const io = new SocketIOServer(server, {
      cors: { origin: config.corsOrigin, credentials: true }
    });
    app.locals.io = io;
    registerSockets(io);

    // Build initial recommendation index
    await buildRecommendationIndex();

    server.listen(config.port, () => {
      console.log(`Server listening on http://localhost:${config.port}`);
    });
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
}

start();
