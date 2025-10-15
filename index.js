const express = require('express');
const book = require('./book.js');
const app = express();
const path = require('path');

const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
})
app.get('/books', (req, res) => {
    // res.setHeader('X-piy','Chandan Sah');//Customer header
    res.json(book);

})
app.get('/books/:id', (req, res) => {
    // const id = parseInt(req.params.id);
    // const book = book.find((e) =>e.id ===id);
    const id = parseInt(req.params.id);

    if(isNaN(id))
        return res.status(400).json({error:'The id must be a number'})

    const foundbook = book.find((e) => e.id == id);
    if(!foundbook)
        return res
            .status(404)
            .json({error:`The book with the id:${id} does not exists`})

    return res.json(foundbook)
})

// POST /books - Add a new book
app.post('/books', (req, res) => {
    const { title, Author } = req.body;
    if (!title || !Author) {
        return res.status(400).json({ error: 'Title and Author are required' });
    }
    const newBook = {
        id: book.length + 1,
        title,
        Author
    };
    book.push(newBook);
    res.status(201).json(newBook);
});

// PUT /books/:id - Update a book
app.put('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ error: 'The id must be a number' });
    }
    const { title, Author } = req.body;
    const bookIndex = book.findIndex((e) => e.id === id);
    if (bookIndex === -1) {
        return res.status(404).json({ error: `The book with the id:${id} does not exist` });
    }
    if (!title || !Author) {
        return res.status(400).json({ error: 'Title and Author are required' });
    }
    book[bookIndex] = { id, title, Author };
    res.json(book[bookIndex]);
});

// DELETE /books/:id - Delete a book
app.delete('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ error: 'The id must be a number' });
    }
    const bookIndex = book.findIndex((e) => e.id === id);
    if (bookIndex === -1) {
        return res.status(404).json({ error: `The book with the id:${id} does not exist` });
    }
    const deletedBook = book.splice(bookIndex, 1);
    res.json(deletedBook[0]);
});

app.listen(PORT, () => {
    console.log(`Server is running at PORT:${PORT}`);
})

