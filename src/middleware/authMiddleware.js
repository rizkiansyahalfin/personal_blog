/**
 * Authentication Middleware
 * Handles login verification and session management
 */

/**
 * Middleware to require logged-in user
 * Redirects to login if not authenticated
 */
function requireLogin(req, res, next) {
    if (req.session?.loggedin) {
        next();
    } else {
        res.redirect('/login');
    }
}

/**
 * Middleware to prevent logged-in users from accessing login page
 */
function redirectIfLoggedIn(req, res, next) {
    if (req.session?.loggedin) {
        res.redirect('/admin');
    } else {
        next();
    }
}

/**
 * Middleware to pass user info to all templates
 */
function passUserToViews(req, res, next) {
    res.locals.isLoggedIn = req.session?.loggedin || false;
    res.locals.username = req.session?.username || null;
    next();
}

module.exports = {
    requireLogin,
    redirectIfLoggedIn,
    passUserToViews
};
