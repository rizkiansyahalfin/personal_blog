/**
 * Article Service - Handles all article CRUD operations using filesystem
 * Provides promises-based API for article management
 */

const fs = require('fs').promises;
const path = require('path');

const ARTICLES_DIR = path.join(__dirname, '../../articles');

/**
 * Ensures articles directory exists
 */
async function ensureArticlesDir() {
    try {
        await fs.access(ARTICLES_DIR);
    } catch {
        await fs.mkdir(ARTICLES_DIR, { recursive: true });
    }
}

/**
 * Get all articles sorted by date (newest first)
 * @returns {Promise<Array>} Array of article objects
 */
async function getAllArticles() {
    try {
        await ensureArticlesDir();
        const files = await fs.readdir(ARTICLES_DIR);
        const jsonFiles = files.filter(f => f.endsWith('.json'));

        const articles = await Promise.all(
            jsonFiles.map(async (file) => {
                const content = await fs.readFile(path.join(ARTICLES_DIR, file), 'utf8');
                return JSON.parse(content);
            })
        );

        return articles.sort((a, b) => new Date(b.date) - new Date(a.date));
    } catch (error) {
        throw new Error(`Failed to read articles: ${error.message}`);
    }
}

/**
 * Get single article by ID
 * @param {string} id - Article ID
 * @returns {Promise<Object>} Article object
 */
async function getArticleById(id) {
    try {
        const filePath = path.join(ARTICLES_DIR, `${id}.json`);
        const content = await fs.readFile(filePath, 'utf8');
        return JSON.parse(content);
    } catch (error) {
        throw new Error(`Article not found: ${error.message}`);
    }
}

/**
 * Create new article
 * @param {Object} article - Article data { title, content }
 * @returns {Promise<Object>} Created article with id and date
 */
async function createArticle(article) {
    try {
        // Validate input
        if (!article.title || !article.title.trim()) {
            throw new Error('Title is required');
        }
        if (!article.content || !article.content.trim()) {
            throw new Error('Content is required');
        }

        await ensureArticlesDir();

        const newArticle = {
            id: Date.now().toString(),
            title: article.title.trim(),
            content: article.content.trim(),
            date: new Date().toISOString()
        };

        const filePath = path.join(ARTICLES_DIR, `${newArticle.id}.json`);
        await fs.writeFile(filePath, JSON.stringify(newArticle, null, 2), 'utf8');

        return newArticle;
    } catch (error) {
        throw new Error(`Failed to create article: ${error.message}`);
    }
}

/**
 * Update existing article
 * @param {string} id - Article ID
 * @param {Object} updates - Updated fields { title, content }
 * @returns {Promise<Object>} Updated article
 */
async function updateArticle(id, updates) {
    try {
        // Validate input
        if (updates.title && !updates.title.trim()) {
            throw new Error('Title cannot be empty');
        }
        if (updates.content && !updates.content.trim()) {
            throw new Error('Content cannot be empty');
        }

        const filePath = path.join(ARTICLES_DIR, `${id}.json`);
        const content = await fs.readFile(filePath, 'utf8');
        const article = JSON.parse(content);

        const updatedArticle = {
            ...article,
            title: updates.title ? updates.title.trim() : article.title,
            content: updates.content ? updates.content.trim() : article.content
        };

        await fs.writeFile(filePath, JSON.stringify(updatedArticle, null, 2), 'utf8');
        return updatedArticle;
    } catch (error) {
        throw new Error(`Failed to update article: ${error.message}`);
    }
}

/**
 * Delete article by ID
 * @param {string} id - Article ID
 * @returns {Promise<void>}
 */
async function deleteArticle(id) {
    try {
        const filePath = path.join(ARTICLES_DIR, `${id}.json`);
        await fs.unlink(filePath);
    } catch (error) {
        throw new Error(`Failed to delete article: ${error.message}`);
    }
}

module.exports = {
    getAllArticles,
    getArticleById,
    createArticle,
    updateArticle,
    deleteArticle,
    ensureArticlesDir
};
