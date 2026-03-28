/**
 * Zod validation middleware factory.
 * Usage: validate(zodSchema)
 */
const validate = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const errors = result.error.errors.map((err) => ({
        field: err.path.join('.'),
        message: err.message,
      }));

      return res.status(400).json({
        success: false,
        message: 'Validation failed.',
        errors,
      });
    }

    // Replace req.body with parsed/cleaned data
    req.body = result.data;
    next();
  };
};

module.exports = validate;
