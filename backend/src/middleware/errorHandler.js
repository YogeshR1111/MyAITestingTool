import ApiError from '../utils/apiError.js';

export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err?.statusCode || 500;
  const message = err?.message || 'Internal Server Error';

  console.error('[API ERROR]', message, err?.details || err);

  res.status(statusCode).json({
    success: false,
    data: null,
    error: {
      message,
      details: err?.details || null,
    },
  });
};
