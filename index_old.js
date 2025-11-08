const express = require('express');
const connectDB = require('./db');
const Book = require('./models/Book');
const app = express();
const path = require('path');

const PORT = 3000;

// Connect to MongoDB
connectDB();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
})

// GET /books - Get all books
app.get('/books', async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// GET /books/:id - Get a specific book by ID
app.get('/books/:id', async (req, res) => {
    try {
        const id = req.params.id;
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'Invalid ID format' });
        }

        const book = await Book.findById(id);
        if (!book) {
            return res.status(404).json({ error: `The book with the id:${id} does not exist` });
        }

        res.json(book);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// POST /books - Add a new book
app.post('/books', async (req, res) => {
    try {
        const { title, Author } = req.body;
        if (!title || !Author) {
            return res.status(400).json({ error: 'Title and Author are required' });
        }

        const newBook = new Book({ title, Author });
        const savedBook = await newBook.save();
        res.status(201).json(savedBook);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// PUT /books/:id - Update a book
app.put('/books/:id', async (req, res) => {
    try {
        const id = req.params.id;
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'Invalid ID format' });
        }

        const { title, Author } = req.body;
        if (!title || !Author) {
            return res.status(400).json({ error: 'Title and Author are required' });
        }

        const updatedBook = await Book.findByIdAndUpdate(
            id,
            { title, Author },
            { new: true, runValidators: true }
        );

        if (!updatedBook) {
            return res.status(404).json({ error: `The book with the id:${id} does not exist` });
        }

        res.json(updatedBook);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// DELETE /books/:id - Delete a book
app.delete('/books/:id', async (req, res) => {
    try {
        const id = req.params.id;
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'Invalid ID format' });
        }

        const deletedBook = await Book.findByIdAndDelete(id);
        if (!deletedBook) {
            return res.status(404).json({ error: `The book with the id:${id} does not exist` });
        }

        res.json(deletedBook);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running at PORT:${PORT}`);
});

