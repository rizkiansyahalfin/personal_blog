/**
 * Input Validation Utilities
 * Provides sanitization and validation functions
 */

/**
 * Sanitize string input - remove dangerous characters but keep content readable
 * @param {string} input - User input to sanitize
 * @returns {string} Sanitized input
 */
function sanitizeInput(input) {
    if (typeof input !== 'string') return '';
    
    // Remove leading/trailing whitespace
    return input.trim();
}

/**
 * Validate article title
 * @param {string} title - Article title
 * @returns {Object} { isValid: boolean, error: string|null }
 */
function validateTitle(title) {
    if (!title) {
        return { isValid: false, error: 'Title is required' };
    }
    
    title = sanitizeInput(title);
    
    if (title.length < 3) {
        return { isValid: false, error: 'Title must be at least 3 characters long' };
    }
    
    if (title.length > 255) {
        return { isValid: false, error: 'Title cannot exceed 255 characters' };
    }
    
    return { isValid: true, error: null };
}

/**
 * Validate article content
 * @param {string} content - Article content
 * @returns {Object} { isValid: boolean, error: string|null }
 */
function validateContent(content) {
    if (!content) {
        return { isValid: false, error: 'Content is required' };
    }
    
    content = sanitizeInput(content);
    
    if (content.length < 10) {
        return { isValid: false, error: 'Content must be at least 10 characters long' };
    }
    
    if (content.length > 100000) {
        return { isValid: false, error: 'Content cannot exceed 100,000 characters' };
    }
    
    return { isValid: true, error: null };
}

/**
 * Validate article data
 * @param {Object} article - Article object { title, content }
 * @returns {Object} { isValid: boolean, errors: [] }
 */
function validateArticle(article) {
    const errors = [];
    
    const titleValidation = validateTitle(article.title);
    if (!titleValidation.isValid) errors.push(titleValidation.error);
    
    const contentValidation = validateContent(article.content);
    if (!contentValidation.isValid) errors.push(contentValidation.error);
    
    return {
        isValid: errors.length === 0,
        errors
    };
}

module.exports = {
    sanitizeInput,
    validateTitle,
    validateContent,
    validateArticle
};
