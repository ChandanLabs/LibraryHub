require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const helmet = require('helmet');
const morgan = require('morgan');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const path = require('path');

// Import models and utilities
const Book = require('./models/Book');
const connectDB = require('./db');
const errorHandler = require('./utils/errorHandler');
const { validateBook, validateObjectId } = require('./middleware/validation');

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

// Security middleware
app.use(helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// CORS configuration
app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true
}));

// Rate limiting
const limiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100, // limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
});
app.use('/api/', limiter);

// Logging
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
} else {
    app.use(morgan('combined'));
}

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes

// Root route - serve the main UI
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// GET /api/books - Get all books with optional filtering and pagination
app.get('/api/books', async (req, res, next) => {
    try {
        let query = {};

        // Search functionality
        if (req.query.search) {
            query.$text = { $search: req.query.search };
        }

        // Filter by genre
        if (req.query.genre) {
            query.genre = req.query.genre;
        }

        // Filter by availability
        if (req.query.available !== undefined) {
            query.isAvailable = req.query.available === 'true';
        }

        // Pagination
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        // Sorting
        let sortOption = {};
        if (req.query.sort) {
            const sortBy = req.query.sort.startsWith('-') ? req.query.sort.substring(1) : req.query.sort;
            const sortOrder = req.query.sort.startsWith('-') ? -1 : 1;
            sortOption[sortBy] = sortOrder;
        } else {
            sortOption = { createdAt: -1 }; // Default sort by newest first
        }

        const books = await Book.find(query)
            .sort(sortOption)
            .skip(skip)
            .limit(limit)
            .select('-__v');

        const totalBooks = await Book.countDocuments(query);
        const totalPages = Math.ceil(totalBooks / limit);

        res.json({
            success: true,
            data: {
                books,
                pagination: {
                    currentPage: page,
                    totalPages,
                    totalBooks,
                    hasNext: page < totalPages,
                    hasPrev: page > 1
                }
            }
        });
    } catch (error) {
        next(error);
    }
});

// GET /api/books/:id - Get a specific book
app.get('/api/books/:id', validateObjectId, async (req, res, next) => {
    try {
        const book = await Book.findById(req.params.id).select('-__v');

        if (!book) {
            return res.status(404).json({
                success: false,
                error: 'Book not found'
            });
        }

        res.json({
            success: true,
            data: { book }
        });
    } catch (error) {
        next(error);
    }
});

// POST /api/books - Create a new book
app.post('/api/books', validateBook, async (req, res, next) => {
    try {
        const newBook = await Book.create(req.body);

        res.status(201).json({
            success: true,
            data: { book: newBook },
            message: 'Book created successfully'
        });
    } catch (error) {
        next(error);
    }
});

// PUT /api/books/:id - Update a book
app.put('/api/books/:id', validateObjectId, validateBook, async (req, res, next) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true,
                select: '-__v'
            }
        );

        if (!updatedBook) {
            return res.status(404).json({
                success: false,
                error: 'Book not found'
            });
        }

        res.json({
            success: true,
            data: { book: updatedBook },
            message: 'Book updated successfully'
        });
    } catch (error) {
        next(error);
    }
});

// DELETE /api/books/:id - Delete a book
app.delete('/api/books/:id', validateObjectId, async (req, res, next) => {
    try {
        const deletedBook = await Book.findByIdAndDelete(req.params.id);

        if (!deletedBook) {
            return res.status(404).json({
                success: false,
                error: 'Book not found'
            });
        }

        res.json({
            success: true,
            data: { book: deletedBook },
            message: 'Book deleted successfully'
        });
    } catch (error) {
        next(error);
    }
});

// GET /api/books/stats - Get book statistics
app.get('/api/books/stats', async (req, res, next) => {
    try {
        const stats = await Book.aggregate([
            {
                $group: {
                    _id: null,
                    totalBooks: { $sum: 1 },
                    availableBooks: {
                        $sum: { $cond: ['$isAvailable', 1, 0] }
                    },
                    genres: { $addToSet: '$genre' },
                    avgPublishedYear: { $avg: '$publishedYear' }
                }
            }
        ]);

        const genreStats = await Book.aggregate([
            {
                $group: {
                    _id: '$genre',
                    count: { $sum: 1 }
                }
            },
            {
                $sort: { count: -1 }
            }
        ]);

        res.json({
            success: true,
            data: {
                stats: stats[0] || { totalBooks: 0, availableBooks: 0, genres: [], avgPublishedYear: null },
                genreBreakdown: genreStats
            }
        });
    } catch (error) {
        next(error);
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'LibraryHub API is running',
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || 'development'
    });
});

// Backward compatibility routes (redirect to new API routes)
app.get('/books', (req, res) => res.redirect('/api/books'));
app.get('/books/:id', (req, res) => res.redirect(`/api/books/${req.params.id}`));
app.post('/books', (req, res) => res.redirect(307, '/api/books'));
app.put('/books/:id', (req, res) => res.redirect(307, `/api/books/${req.params.id}`));
app.delete('/books/:id', (req, res) => res.redirect(307, `/api/books/${req.params.id}`));

// Error handling middleware (must be last)
app.use(errorHandler);

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        error: 'Route not found'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 LibraryHub API Server running on port ${PORT}`);
    console.log(`📚 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`🔗 API Documentation: http://localhost:${PORT}/api-docs`);
    console.log(`🌐 Frontend: http://localhost:${PORT}`);
});

module.exports = app;
