const AppError = require('../utils/AppError');

const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const details = result.error.errors.map((e) => ({
      field: e.path.join('.'),
      message: e.message,
    }));
    return next(new AppError(details[0]?.message || 'Validation failed', 400, details));
  }
  req.body = result.data;
  next();
};

module.exports = { validate };
