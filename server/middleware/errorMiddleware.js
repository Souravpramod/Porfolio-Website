import { ApiError } from '../utils/apiUtils.js';

export function notFoundHandler(req, res, next) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  const message =
    status === 500 && process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : err.message;

  if (status >= 500) console.error('[error]', err);

  res.status(status).json({
    success: false,
    error: { message, details: err.details },
  });
}
