/**
 * Admin Routes - Authentication and article management
 * /login (GET/POST)
 * /logout (GET)
 * /admin (GET)
 * /admin/add (GET/POST)
 * /admin/edit/:id (GET/POST)
 * /admin/delete/:id (POST)
 */

const express = require('express');
const router = express.Router();
const articleService = require('../utils/fileArticleService');
const validation = require('../utils/validation');
const { createError } = require('../middleware/errorHandler');
const { requireLogin, redirectIfLoggedIn } = require('../middleware/authMiddleware');

// Hardcoded admin credentials (in production, use database with hashed passwords)
const ADMIN_USER = {
    username: 'admin',
    password: 'password123'
};

/**
 * GET /login - Display login form
 */
router.get('/login', redirectIfLoggedIn, (req, res) => {
    res.render('admin/login', { error: null });
});

/**
 * POST /login - Process login
 */
router.post('/login', redirectIfLoggedIn, (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.render('admin/login', { 
            error: 'Username and password are required' 
        });
    }

    if (username === ADMIN_USER.username && password === ADMIN_USER.password) {
        req.session.loggedin = true;
        req.session.username = username;
        res.redirect('/admin');
    } else {
        res.render('admin/login', { 
            error: 'Invalid username or password' 
        });
    }
});

/**
 * GET /logout - Logout user
 */
router.get('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error('Session destruction error:', err);
        }
        res.clearCookie('connect.sid');
        res.redirect('/');
    });
});

/**
 * GET /admin - Dashboard with all articles
 */
router.get('/admin', requireLogin, async (req, res, next) => {
    try {
        const articles = await articleService.getAllArticles();
        res.render('admin/dashboard', { articles, error: null, success: null });
    } catch (error) {
        next(createError(error.message, 500));
    }
});

/**
 * GET /admin/add - Display article creation form
 */
router.get('/admin/add', requireLogin, (req, res) => {
    res.render('admin/add-article', { error: null });
});

/**
 * POST /admin/add - Create new article (CREATE)
 */
router.post('/admin/add', requireLogin, async (req, res, next) => {
    try {
        const { title, content } = req.body;

        // Validate input
        const validation_result = validation.validateArticle({ title, content });
        if (!validation_result.isValid) {
            return res.render('admin/add-article', { 
                error: validation_result.errors[0] 
            });
        }

        // Create article
        await articleService.createArticle({ title, content });

        // Redirect to dashboard with success message
        res.redirect('/admin?success=Article created successfully');
    } catch (error) {
        next(createError(error.message, 500));
    }
});

/**
 * GET /admin/edit/:id - Display article edit form
 */
router.get('/admin/edit/:id', requireLogin, async (req, res, next) => {
    try {
        const article = await articleService.getArticleById(req.params.id);
        res.render('admin/edit-article', { article, error: null });
    } catch (error) {
        next(createError('Article not found', 404));
    }
});

/**
 * POST /admin/edit/:id - Update article (UPDATE)
 */
router.post('/admin/edit/:id', requireLogin, async (req, res, next) => {
    try {
        const { title, content } = req.body;

        // Validate input
        const validation_result = validation.validateArticle({ title, content });
        if (!validation_result.isValid) {
            const article = await articleService.getArticleById(req.params.id);
            return res.render('admin/edit-article', { 
                article,
                error: validation_result.errors[0]
            });
        }

        // Update article
        await articleService.updateArticle(req.params.id, { title, content });

        // Redirect with success
        res.redirect('/admin?success=Article updated successfully');
    } catch (error) {
        next(createError(error.message, 500));
    }
});

/**
 * POST /admin/delete/:id - Delete article (DELETE)
 * Note: Using POST instead of GET for destructive operation (security best practice)
 * Also supports GET for backward compatibility with frontend links
 */
router.post('/admin/delete/:id', requireLogin, async (req, res, next) => {
    try {
        await articleService.deleteArticle(req.params.id);
        res.redirect('/admin?success=Article deleted successfully');
    } catch (error) {
        next(createError(error.message, 500));
    }
});

// Support GET for delete (for backward compatibility with existing frontend)
// In production, migrate to POST-only with CSRF tokens
router.get('/admin/delete/:id', requireLogin, async (req, res, next) => {
    try {
        await articleService.deleteArticle(req.params.id);
        res.redirect('/admin?success=Article deleted successfully');
    } catch (error) {
        next(createError(error.message, 500));
    }
});

module.exports = router;
