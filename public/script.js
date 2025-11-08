document.addEventListener('DOMContentLoaded', function() {
    const addBookForm = document.getElementById('add-book-form');
    const editBookForm = document.getElementById('edit-book-form');
    const booksContainer = document.getElementById('books-container');
    const welcomeModal = document.getElementById('welcome-modal');
    const editModal = document.getElementById('edit-modal');
    const closeModalBtn = document.getElementById('close-modal');
    const cancelEditBtn = document.getElementById('cancel-edit');

    // Check if user has visited before
    if (!localStorage.getItem('visited')) {
        welcomeModal.style.display = 'block';
        localStorage.setItem('visited', 'true');
    }

    // Close welcome modal
    closeModalBtn.addEventListener('click', function() {
        welcomeModal.style.display = 'none';
    });

    // Load books on page load
    loadBooks();

    // Add book form submission
    addBookForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const title = document.getElementById('title').value;
        const author = document.getElementById('author').value;

        fetch('/books', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title, Author: author }),
        })
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                alert('Error: ' + data.error);
            } else {
                addBookForm.reset();
                loadBooks();
            }
        })
        .catch(error => console.error('Error:', error));
    });

    // Edit book form submission
    editBookForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const id = document.getElementById('edit-id').value;
        const title = document.getElementById('edit-title').value;
        const author = document.getElementById('edit-author').value;

        fetch(`/books/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title, Author: author }),
        })
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                alert('Error: ' + data.error);
            } else {
                editModal.style.display = 'none';
                loadBooks();
            }
        })
        .catch(error => console.error('Error:', error));
    });

    // Cancel edit
    cancelEditBtn.addEventListener('click', function() {
        editModal.style.display = 'none';
    });

    // Load books function
    function loadBooks() {
        fetch('/books')
        .then(response => response.json())
        .then(books => {
            booksContainer.innerHTML = '';
            if (books.length === 0) {
                booksContainer.innerHTML = '<p>No books available.</p>';
            } else {
                books.forEach(book => {
                    const bookElement = document.createElement('div');
                    bookElement.className = 'book-item';
                    bookElement.innerHTML = `
                        <div class="book-info">
                            <h3>${book.title}</h3>
                            <p>Author: ${book.Author}</p>
                        </div>
                        <div class="book-actions">
                            <button class="edit-btn" data-id="${book.id}">Edit</button>
                            <button class="delete-btn" data-id="${book.id}">Delete</button>
                        </div>
                    `;
                    booksContainer.appendChild(bookElement);
                });

                // Add event listeners to edit and delete buttons
                document.querySelectorAll('.edit-btn').forEach(btn => {
                    btn.addEventListener('click', function() {
                        const id = this.getAttribute('data-id');
                        editBook(id);
                    });
                });

                document.querySelectorAll('.delete-btn').forEach(btn => {
                    btn.addEventListener('click', function() {
                        const id = this.getAttribute('data-id');
                        deleteBook(id);
                    });
                });
            }
        })
        .catch(error => console.error('Error:', error));
    }

    // Edit book function
    function editBook(id) {
        fetch(`/books/${id}`)
        .then(response => response.json())
        .then(book => {
            if (book.error) {
                alert('Error: ' + book.error);
            } else {
                document.getElementById('edit-id').value = book.id;
                document.getElementById('edit-title').value = book.title;
                document.getElementById('edit-author').value = book.Author;
                editModal.style.display = 'block';
            }
        })
        .catch(error => console.error('Error:', error));
    }

    // Delete book function
    function deleteBook(id) {
        if (confirm('Are you sure you want to delete this book?')) {
            fetch(`/books/${id}`, {
                method: 'DELETE',
            })
            .then(response => response.json())
            .then(data => {
                if (data.error) {
                    alert('Error: ' + data.error);
                } else {
                    loadBooks();
                }
            })
            .catch(error => console.error('Error:', error));
        }
    }
});
