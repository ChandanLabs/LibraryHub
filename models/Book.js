const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'A book must have a title'],
        trim: true,
        maxlength: [200, 'A book title must have less or equal than 200 characters'],
        minlength: [1, 'A book title must have more or equal than 1 character']
    },
    Author: {
        type: String,
        required: [true, 'A book must have an author'],
        trim: true,
        maxlength: [100, 'An author name must have less or equal than 100 characters'],
        minlength: [1, 'An author name must have more or equal than 1 character']
    },
    genre: {
        type: String,
        trim: true,
        maxlength: [50, 'Genre must have less or equal than 50 characters'],
        enum: {
            values: ['Fiction', 'Non-Fiction', 'Mystery', 'Romance', 'Science Fiction', 'Fantasy', 'Biography', 'History', 'Self-Help', 'Other'],
            message: 'Genre must be one of: Fiction, Non-Fiction, Mystery, Romance, Science Fiction, Fantasy, Biography, History, Self-Help, Other'
        }
    },
    isbn: {
        type: String,
        trim: true,
        validate: {
            validator: function(v) {
                return /^(?:\d{10}|\d{13})$/.test(v);
            },
            message: 'ISBN must be 10 or 13 digits'
        }
    },
    publishedYear: {
        type: Number,
        min: [1000, 'Published year must be after 1000'],
        max: [new Date().getFullYear(), 'Published year cannot be in the future']
    },
    description: {
        type: String,
        trim: true,
        maxlength: [1000, 'Description must have less or equal than 1000 characters']
    },
    isAvailable: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Index for search functionality
bookSchema.index({ title: 'text', Author: 'text', description: 'text' });

// Virtual for book age
bookSchema.virtual('age').get(function() {
    if (this.publishedYear) {
        return new Date().getFullYear() - this.publishedYear;
    }
    return null;
});

// Static method to find books by genre
bookSchema.statics.findByGenre = function(genre) {
    return this.find({ genre: new RegExp(genre, 'i') });
};

// Instance method to check if book is old
bookSchema.methods.isOldBook = function() {
    return this.age && this.age > 50;
};

module.exports = mongoose.model('Book', bookSchema);
