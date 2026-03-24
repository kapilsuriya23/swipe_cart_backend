const { UniqueConstraintError, ValidationError, DatabaseError } = require('sequelize');

const errorHandler = (err, req, res, next) => {
  // Always log the full error in development
  console.error('\n=== ERROR ===');
  console.error('Route:', req.method, req.path);
  console.error('Message:', err.message);
  if (err.stack) console.error('Stack:', err.stack);
  console.error('=============\n');

  // Sequelize unique constraint (e.g. duplicate email)
  if (err instanceof UniqueConstraintError) {
    const field = err.errors?.[0]?.path || 'field';
    return res.status(400).json({ message: `${field} already exists.` });
  }

  // Sequelize validation error
  if (err instanceof ValidationError) {
    const messages = err.errors.map((e) => e.message);
    return res.status(400).json({ message: messages.join(', ') });
  }

  // Sequelize database error (constraint violations, missing columns etc)
  if (err instanceof DatabaseError) {
    return res.status(500).json({
      message: 'Database error: ' + err.message,
    });
  }

  res.status(err.statusCode || 500).json({
    message: err.message || 'Internal server error',
  });
};

module.exports = errorHandler;