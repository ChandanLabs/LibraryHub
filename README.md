# Book Store API and UI

This project is a simple book store application built with Node.js, Express, and a basic HTML/CSS/JavaScript frontend. It provides a RESTful API for managing books and a user interface for CRUD operations.

## Features

- **API Endpoints:**
  - GET /books - Retrieve all books
  - GET /books/:id - Retrieve a specific book by ID
  - POST /books - Add a new book
  - PUT /books/:id - Update an existing book
  - DELETE /books/:id - Delete a book

- **User Interface:**
  - Welcome modal with usage instructions for new users
  - Form to add new books
  - List of books with edit and delete buttons
  - Blurred background modal on first visit

## Installation

1. Navigate to the project directory:
   ```
   cd 01
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the server:
   ```
   npm start
   ```

The server will run on http://localhost:3000.

## API Documentation

### GET /books
Retrieves all books.

**Response:**
```json
[
  {
    "id": 1,
    "title": "Hey Ram",
    "Author": "Dr.xyz"
  },
  {
    "id": 2,
    "title": "Sita Ram",
    "Author": "Dr.xyz"
  }
]
```

### GET /books/:id
Retrieves a specific book by ID.

**Parameters:**
- `id` (number): The ID of the book

**Response:**
```json
{
  "id": 1,
  "title": "Hey Ram",
  "Author": "Dr.xyz"
}
```

**Error Responses:**
- 400: Invalid ID (not a number)
- 404: Book not found

### POST /books
Adds a new book.

**Request Body:**
```json
{
  "title": "New Book Title",
  "Author": "Author Name"
}
```

**Response:**
```json
{
  "id": 6,
  "title": "New Book Title",
  "Author": "Author Name"
}
```

**Error Responses:**
- 400: Missing title or author

### PUT /books/:id
Updates an existing book.

**Parameters:**
- `id` (number): The ID of the book to update

**Request Body:**
```json
{
  "title": "Updated Title",
  "Author": "Updated Author"
}
```

**Response:**
```json
{
  "id": 1,
  "title": "Updated Title",
  "Author": "Updated Author"
}
```

**Error Responses:**
- 400: Invalid ID or missing title/author
- 404: Book not found

### DELETE /books/:id
Deletes a book.

**Parameters:**
- `id` (number): The ID of the book to delete

**Response:**
```json
{
  "id": 1,
  "title": "Hey Ram",
  "Author": "Dr.xyz"
}
```

**Error Responses:**
- 400: Invalid ID
- 404: Book not found

## Usage

1. Start the server as described in Installation.
2. Open http://localhost:3000 in your browser.
3. A welcome modal will appear with instructions.
4. Use the form to add new books.
5. View, edit, or delete books using the buttons in the list.

## Project Structure

```
01/
├── index.js          # Main server file with API routes
├── book.js           # Book data (in-memory array)
├── public/
│   └── index.html    # Frontend UI
├── package.json      # Dependencies and scripts
└── README.md         # This documentation
```

## Technologies Used

- Node.js
- Express.js
- HTML/CSS/JavaScript
