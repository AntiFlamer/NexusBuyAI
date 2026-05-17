export function createHttpError(statusCode, message, options = {}) {
  const error = new Error(message);
  error.statusCode = statusCode;

  if (options.code) {
    error.code = options.code;
  }

  if (options.details) {
    error.details = options.details;
  } else if (Object.keys(options).length > 0 && !options.code) {
    error.details = options;
  }

  return error;
}
