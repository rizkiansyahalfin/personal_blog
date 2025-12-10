/**
 * Personal Blog Application
 * 
 * A simple Node.js + Express + EJS blog with filesystem-based article storage
 * Features: Guest home/article pages, admin CRUD operations, session-based auth
 * 
 * @author Blog Team
 * @version 1.0.0
 */

const express = require('express');
const session = require('express-session');
const path = require('path');

// Custom middleware
const { errorHandler } = require('./src/middleware/errorHandler');
const { passUserToViews } = require('./src/middleware/authMiddleware');

// Routes
const guestRoutes = require('./src/routes/guestRoutes');
const adminRoutes = require('./src/routes/adminRoutes');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// ============================================================================
// VIEW ENGINE CONFIGURATION
// ============================================================================

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ============================================================================
// MIDDLEWARE SETUP
// ============================================================================

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session configuration
// Security note: In production, use secure cookies with HTTPS and strong secret
app.use(session({
    secret: process.env.SESSION_SECRET || 'your-secret-key-change-in-production',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: process.env.NODE_ENV === 'production', // Requires HTTPS in production
        httpOnly: true, // Prevents client-side JS from accessing the cookie
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
}));

// Pass user info to all templates
app.use(passUserToViews);

// ============================================================================
// ROUTES
// ============================================================================

// Guest routes (public)
app.use(guestRoutes);

// Admin routes (authenticated)
app.use(adminRoutes);

// ============================================================================
// ERROR HANDLING
// ============================================================================

// 404 Not Found middleware
app.use((req, res, next) => {
    res.status(404).render('error', {
        statusCode: 404,
        message: 'Page not found',
        errorType: 'notFound',
        requestUrl: req.originalUrl,
        isLoggedIn: req.session?.loggedin || false,
        username: req.session?.username || null
    });
});

// Global error handler (must be registered last)
app.use(errorHandler);

// ============================================================================
// SERVER STARTUP
// ============================================================================

const server = app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════════════════╗
║          Personal Blog Server Started Successfully              ║
╠════════════════════════════════════════════════════════════════╣
║ 🌐 Server: http://localhost:${PORT}                           
║ 📂 Views: ${path.join(__dirname, 'views')}
║ 📄 Articles: ${path.join(__dirname, 'articles')}
║ 🔐 Session: ${process.env.NODE_ENV === 'production' ? 'HTTPS (Secure)' : 'Development'}
╚════════════════════════════════════════════════════════════════╝
    `);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM signal received: closing HTTP server');
    server.close(() => {
        console.log('HTTP server closed');
        process.exit(0);
    });
});

module.exports = app;
