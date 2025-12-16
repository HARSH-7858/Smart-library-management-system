export function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  if (status >= 500) {
    // Log server errors
    // In production, use a proper logger
    console.error(err);
  }
  res.status(status).json({ error: message });
}
