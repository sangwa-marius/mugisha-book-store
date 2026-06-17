const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a book title'],
      trim: true,
      maxlength: [100, 'Title cannot be more than 100 characters']
    },
    author: {
      type: String,
      required: [true, 'Please provide an author name'],
      trim: true,
      maxlength: [50, 'Author name cannot be more than 50 characters']
    },

    price: {
      type: Number,
      required: [true, 'Please provide a price'],
      min: [0, 'Price cannot be negative']
    },

    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  
  { timestamps: true }
);

module.exports = mongoose.model('Book', bookSchema);