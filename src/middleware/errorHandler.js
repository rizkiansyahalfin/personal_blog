/**
 * Global Error Handler Middleware
 * Catches and handles all application errors
 */

/**
 * Error handling middleware
 * Must be registered last in middleware stack
 */
function errorHandler(err, req, res, next) {
    // Log error for debugging (in production, use proper logging service)
    console.error('Error:', err.message);
    console.error('Stack:', err.stack);

    // Determine status code
    const statusCode = err.statusCode || 500;
    
    // Determine error message
    const isProduction = process.env.NODE_ENV === 'production';
    const message = isProduction && statusCode === 500 
        ? 'Internal Server Error' 
        : err.message || 'Unknown Error';

    // Determine error type for UI
    let errorType = 'error';
    if (statusCode === 404) errorType = 'notFound';
    if (statusCode === 400) errorType = 'badRequest';
    if (statusCode === 403) errorType = 'forbidden';
    if (statusCode === 401) errorType = 'unauthorized';

    // Send error response
    res.status(statusCode).render('error', {
        statusCode,
        message,
        errorType,
        requestUrl: req.originalUrl,
        isLoggedIn: req.session?.loggedin || false,
        username: req.session?.username || null
    });
}

/**
 * Create an error with custom status code
 * @param {string} message - Error message
 * @param {number} statusCode - HTTP status code
 * @returns {Error} Error object with statusCode property
 */
function createError(message, statusCode = 500) {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
}

module.exports = {
    errorHandler,
    createError
};
