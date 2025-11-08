# LibraryHub - Professional Book Management API & UI

A comprehensive book management system built with Node.js, Express, MongoDB, and a modern HTML/CSS/JavaScript frontend. This project demonstrates professional API development practices including advanced querying, security, validation, and error handling.

## 🚀 Features

### **Advanced API Endpoints**
- **Full CRUD Operations**: Create, Read, Update, Delete books
- **Advanced Querying**: Search, filter, sort, and paginate books
- **Statistics**: Get comprehensive book statistics and analytics
- **Health Checks**: API health monitoring endpoint

### **Professional Features**
- **Full-Text Search**: Search across book titles and descriptions
- **Filtering & Sorting**: Filter by genre, availability; sort by any field
- **Pagination**: Efficient data loading with customizable page sizes
- **Data Validation**: Robust input validation with detailed error messages
- **Security**: Rate limiting, CORS, security headers, and input sanitization
- **Error Handling**: Comprehensive error handling with custom error classes
- **Logging**: Request logging with Morgan for debugging and monitoring

### **User Interface**
- **Modern Design**: Clean, responsive UI with professional styling
- **Welcome Modal**: Interactive onboarding for new users
- **CRUD Operations**: Add, edit, and delete books through the UI
- **Real-time Updates**: Dynamic book list updates without page refresh

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or cloud service like MongoDB Atlas)

### Installation Steps

1. **Clone and navigate to the project directory:**
   ```bash
   cd Project/LibraryHub
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Configuration:**
   Create a `.env` file in the root directory:
   ```env
   NODE_ENV=development
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/libraryhub
   CORS_ORIGIN=http://localhost:3000
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=100
   ```

4. **Start MongoDB:**
   Make sure MongoDB is running on your system.

5. **Start the server:**
   ```bash
   npm start
   ```

The server will run on http://localhost:3000.

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Endpoints

#### **GET /api/books** - Retrieve Books with Advanced Querying
Retrieves books with optional search, filtering, pagination, and sorting.

**Query Parameters:**
- `search` (string): Full-text search in title and description
- `genre` (string): Filter by book genre
- `available` (boolean): Filter by availability (true/false)
- `page` (number): Page number for pagination (default: 1)
- `limit` (number): Number of books per page (default: 10)
- `sort` (string): Sort field (prefix with '-' for descending, e.g., '-publishedYear')

**Example Requests:**
```bash
# Get all books
GET /api/books

# Search for books
GET /api/books?search=fiction

# Filter by genre with pagination
GET /api/books?genre=Science%20Fiction&page=1&limit=5

# Sort by publication year (newest first)
GET /api/books?sort=-publishedYear
```

**Response:**
```json
{
  "success": true,
  "data": {
    "books": [
      {
        "_id": "64f1a2b3c4d5e6f7g8h9i0j1",
        "title": "The Great Gatsby",
        "Author": "F. Scott Fitzgerald",
        "genre": "Fiction",
        "isbn": "978-0-7432-7356-5",
        "publishedYear": 1925,
        "description": "A classic American novel...",
        "isAvailable": true,
        "createdAt": "2023-09-01T10:00:00.000Z",
        "updatedAt": "2023-09-01T10:00:00.000Z"
      }
    ],
    "pagination": {
      "currentPage": 1,
      "totalPages": 5,
      "totalBooks": 50,
      "hasNext": true,
      "hasPrev": false
    }
  }
}
```

#### **GET /api/books/:id** - Get Specific Book
Retrieves a single book by its MongoDB ObjectId.

**Parameters:**
- `id` (string): MongoDB ObjectId of the book

**Response:**
```json
{
  "success": true,
  "data": {
    "book": {
      "_id": "64f1a2b3c4d5e6f7g8h9i0j1",
      "title": "The Great Gatsby",
      "Author": "F. Scott Fitzgerald",
      "genre": "Fiction",
      "isbn": "978-0-7432-7356-5",
      "publishedYear": 1925,
      "description": "A classic American novel...",
      "isAvailable": true,
      "createdAt": "2023-09-01T10:00:00.000Z",
      "updatedAt": "2023-09-01T10:00:00.000Z"
    }
  }
}
```

#### **POST /api/books** - Create New Book
Creates a new book in the database.

**Request Body:**
```json
{
  "title": "New Book Title",
  "Author": "Author Name",
  "genre": "Fiction",
  "isbn": "978-0-123456-78-9",
  "publishedYear": 2023,
  "description": "Book description...",
  "isAvailable": true
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "book": {
      "_id": "64f1a2b3c4d5e6f7g8h9i0j1",
      "title": "New Book Title",
      "Author": "Author Name",
      "genre": "Fiction",
      "isbn": "978-0-123456-78-9",
      "publishedYear": 2023,
      "description": "Book description...",
      "isAvailable": true,
      "createdAt": "2023-09-01T10:00:00.000Z",
      "updatedAt": "2023-09-01T10:00:00.000Z"
    }
  },
  "message": "Book created successfully"
}
```

#### **PUT /api/books/:id** - Update Book
Updates an existing book by its ID.

**Parameters:**
- `id` (string): MongoDB ObjectId of the book to update

**Request Body:** (same as POST, all fields optional)
```json
{
  "title": "Updated Title",
  "isAvailable": false
}
```

#### **DELETE /api/books/:id** - Delete Book
Deletes a book from the database.

**Parameters:**
- `id` (string): MongoDB ObjectId of the book to delete

#### **GET /api/books/stats** - Get Book Statistics
Retrieves comprehensive statistics about the book collection.

**Response:**
```json
{
  "success": true,
  "data": {
    "stats": {
      "totalBooks": 150,
      "availableBooks": 120,
      "genres": ["Fiction", "Science Fiction", "Biography"],
      "avgPublishedYear": 1995.5
    },
    "genreBreakdown": [
      { "_id": "Fiction", "count": 60 },
      { "_id": "Science Fiction", "count": 45 },
      { "_id": "Biography", "count": 30 }
    ]
  }
}
```

#### **GET /api/health** - Health Check
Checks if the API is running and connected to the database.

**Response:**
```json
{
  "success": true,
  "message": "LibraryHub API is running",
  "timestamp": "2023-09-01T10:00:00.000Z",
  "environment": "development"
}
```

## 🎨 User Interface

### Accessing the UI
1. Start the server as described in Installation
2. Open http://localhost:3000 in your web browser
3. A welcome modal will appear with usage instructions
4. Use the form to add new books
5. View, edit, or delete books using the interface buttons

### UI Features
- **Responsive Design**: Works on desktop and mobile devices
- **Interactive Modals**: Welcome modal and edit book modal
- **Real-time Updates**: Book list updates immediately after operations
- **Professional Styling**: Clean, modern interface design

## 📁 Project Structure

```
LibraryHub/
├── .env                    # Environment configuration
├── index.js               # Main server file with API routes
├── db.js                  # MongoDB connection
├── package.json           # Dependencies and scripts
├── README.md              # This documentation
├── models/
│   └── Book.js            # Book model with Mongoose schema
├── middleware/
│   └── validation.js      # Input validation middleware
├── utils/
│   └── errorHandler.js    # Custom error handling
├── public/                # Frontend files
│   ├── index.html         # Main UI page
│   ├── script.js          # Frontend JavaScript
│   └── styles.css         # UI styling
└── TODO.md                # Development roadmap
```

## 🛡️ Security Features

- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Input Validation**: Comprehensive validation using Joi
- **Security Headers**: Helmet.js for security headers
- **CORS**: Configured cross-origin resource sharing
- **Error Sanitization**: Sensitive information not exposed in errors

## 🧪 Testing

### Manual Testing
Use tools like Postman, Insomnia, or curl to test the API endpoints.

### Example curl Commands
```bash
# Get all books
curl http://localhost:3000/api/books

# Create a new book
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Book","Author":"Test Author","genre":"Fiction"}'

# Search books
curl "http://localhost:3000/api/books?search=fiction"
```

## 🚀 Deployment

### Environment Variables for Production
```env
NODE_ENV=production
PORT=3000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/libraryhub
CORS_ORIGIN=https://yourdomain.com
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=1000
```

### Production Considerations
- Set `NODE_ENV=production` for optimized performance
- Use a production MongoDB instance (MongoDB Atlas recommended)
- Configure proper CORS origins
- Set up monitoring and logging
- Consider using a process manager like PM2

## 🏗️ Technologies Used

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework for Node.js
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling

### Security & Validation
- **Helmet**: Security headers
- **Joi**: Data validation
- **Express Rate Limit**: Rate limiting
- **CORS**: Cross-origin resource sharing

### Development Tools
- **Morgan**: HTTP request logger
- **Dotenv**: Environment variable management
- **Nodemon**: Development auto-restart

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox/Grid
- **Vanilla JavaScript**: DOM manipulation and API calls

## 📈 Future Enhancements

- **User Authentication**: JWT-based authentication system
- **Book Categories**: Hierarchical category system
- **File Uploads**: Book cover image uploads
- **Advanced Search**: Faceted search and filters
- **API Documentation**: Interactive Swagger documentation
- **Testing Suite**: Unit and integration tests
- **Caching**: Redis caching for improved performance
- **Docker**: Containerization for easy deployment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

Built with ❤️ for learning and demonstration purposes.

---

**Ready to explore?** Start the server and visit http://localhost:3000 to see LibraryHub in action!
