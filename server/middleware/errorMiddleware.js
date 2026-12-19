// Runs when no route matched
const notFound = (req, res, next) => {
  res.status(404);
  next(new Error(`Route not found: ${req.method} ${req.originalUrl}`));
};

// Central error handler: every next(error) ends up here
const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  let message = err.message || 'Server error';

  // Mongoose schema validation failed
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors).map((e) => e.message).join(', ');
  }
  // Duplicate key (unique index), e.g. same email twice
  if (err.code === 11000) {
    statusCode = 409;
    message = 'Email is already registered';
  }
  // Invalid MongoDB ObjectId in a URL
  if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid ID format';
  }
  // JWT problems
  if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Not authorized, invalid token';
  }
  if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Not authorized, token expired';
  }
  // Malformed JSON body
  // Request body larger than the limit
   if (err.type === 'entity.too.large') {
  statusCode = 413;
  message = 'Request body too large';
  }
  if (err.type === 'entity.parse.failed') {
    statusCode = 400;
    message = 'Invalid JSON in request body';
  }

  if (statusCode === 500) console.error(err);

  res.status(statusCode).json({ message });
};

module.exports = { notFound, errorHandler };