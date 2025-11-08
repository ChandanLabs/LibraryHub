const Joi = require('joi');

// Book validation schemas
const bookSchema = Joi.object({
    title: Joi.string()
        .min(1)
        .max(200)
        .required()
        .messages({
            'string.empty': 'Title cannot be empty',
            'string.max': 'Title must be less than 200 characters',
            'any.required': 'Title is required'
        }),

    Author: Joi.string()
        .min(1)
        .max(100)
        .required()
        .messages({
            'string.empty': 'Author cannot be empty',
            'string.max': 'Author name must be less than 100 characters',
            'any.required': 'Author is required'
        }),

    genre: Joi.string()
        .min(1)
        .max(50)
        .optional()
        .messages({
            'string.max': 'Genre must be less than 50 characters'
        }),

    isbn: Joi.string()
        .pattern(/^(?:\d{10}|\d{13})$/)
        .optional()
        .messages({
            'string.pattern.base': 'ISBN must be 10 or 13 digits'
        }),

    publishedYear: Joi.number()
        .integer()
        .min(1000)
        .max(new Date().getFullYear())
        .optional()
        .messages({
            'number.min': 'Published year must be after 1000',
            'number.max': 'Published year cannot be in the future'
        }),

    description: Joi.string()
        .max(1000)
        .optional()
        .messages({
            'string.max': 'Description must be less than 1000 characters'
        })
});

// Validation middleware
const validateBook = (req, res, next) => {
    const { error } = bookSchema.validate(req.body, { abortEarly: false });

    if (error) {
        const errors = error.details.map(detail => ({
            field: detail.path.join('.'),
            message: detail.message
        }));

        return res.status(400).json({
            error: 'Validation failed',
            details: errors
        });
    }

    next();
};

// ID validation middleware
const validateObjectId = (req, res, next) => {
    const id = req.params.id;
    const objectIdRegex = /^[0-9a-fA-F]{24}$/;

    if (!objectIdRegex.test(id)) {
        return res.status(400).json({
            error: 'Invalid ID format. Must be a valid MongoDB ObjectId'
        });
    }

    next();
};

module.exports = {
    validateBook,
    validateObjectId
};
