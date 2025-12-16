import { SOCKET_EVENTS } from '../constants.js';

export function registerSockets(io) {
  io.on('connection', (socket) => {
    // Could authenticate socket if needed
    socket.on('disconnect', () => {});
  });
}

export function emitAvailabilityUpdated(app, { bookId, availableCopies }) {
  const io = app?.locals?.io;
  if (!io) return;
  io.emit(SOCKET_EVENTS.availabilityUpdated, { bookId, availableCopies });
}
