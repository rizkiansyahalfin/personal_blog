/**
 * Guest Routes - Public blog pages
 * /
 * /articles/:id
 */

const express = require('express');
const router = express.Router();
const articleService = require('../utils/fileArticleService');
const { createError } = require('../middleware/errorHandler');

/**
 * GET / - Home page with all articles
 */
router.get('/', async (req, res, next) => {
    try {
        const articles = await articleService.getAllArticles();
        res.render('public/home', { articles });
    } catch (error) {
        next(createError(error.message, 500));
    }
});

/**
 * GET /articles/:id - Display single article
 */
router.get('/articles/:id', async (req, res, next) => {
    try {
        const article = await articleService.getArticleById(req.params.id);
        res.render('public/article', { article });
    } catch (error) {
        next(createError(`Article not found: ${req.params.id}`, 404));
    }
});

module.exports = router;
