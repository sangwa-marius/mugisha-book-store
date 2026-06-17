const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const malog = require("malogg")
require('dotenv').config();


const app = express();

// Middleware
app.use(malog)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// MongoDB Connection
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/mugisha-bookstore';

mongoose.connect(mongoUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => {
    console.log(' MongoDB connected successfully');
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });

// Routes
const booksRouter = require('./routes/books');

// API endpoints
app.use('/api/books', booksRouter);

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Mugisha\'s Bookstore API',
    status: 'Server is running',
    endpoints: {
      'GET /api/books': 'Get all books',
      'GET /api/books/:id': 'Get a single book',
      'POST /api/books': 'Create a new book',
      'PUT /api/books/:id': 'Update a book',
      'DELETE /api/books/:id': 'Delete a book',
      'GET /api/books/search/query?q=searchTerm': 'Search books by title or author'
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal Server Error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found'
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n Server running on http://localhost:${PORT}`);
  console.log(` Mugisha's Bookstore API is live!`);
});

module.exports = app;