import ApiError from '../utils/apiError.js';

export const validateBody = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const details = error.details.map((detail) => ({
      path: detail.path.join('.'),
      message: detail.message,
    }));
    return next(new ApiError(400, 'Validation failed', details));
  }

  req.body = value;
  next();
};
