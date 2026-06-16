# Mugisha's Bookstore API

A RESTful API for managing books in a bookstore, built with Express.js and MongoDB using Mongoose.

## 📋 Features

- ✅ Create, Read, Update, Delete (CRUD) operations for books
- ✅ Search books by title or author
- ✅ MongoDB integration with Mongoose
- ✅ Input validation and error handling
- ✅ CORS enabled for cross-origin requests
- ✅ Environment variable support

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB installed locally OR MongoDB Atlas account (cloud)
- npm or yarn

### Step 1: Install Dependencies

```bash
cd Mugisha_Book_Store
npm install
```

### Step 2: Configure Environment Variables

Copy `.env.example` to `.env` and update with your MongoDB connection string:

```bash
cp .env.example .env
```

Edit `.env`:
```
MONGODB_URI=mongodb://localhost:27017/mugisha-bookstore
PORT=5000
```

**For MongoDB Atlas (Cloud):**
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mugisha-bookstore
```

### Step 3: Start the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

You should see:
```
MongoDB connected successfully
Server running on http://localhost:5000
Mugisha's Bookstore API is live!
```

## 📚 API Endpoints

### 1. Get All Books
```
GET /api/books
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
      "title": "Things Fall Apart",
      "author": "Chinua Achebe",
      "price": 15.99,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### 2. Get Single Book
```
GET /api/books/:id
```

**Example:**
```
GET /api/books/64f5a1b2c3d4e5f6g7h8i9j0
```

### 3. Create New Book
```
POST /api/books
```

**Request body:**
```json
{
  "title": "The Thing Around Your Neck",
  "author": "Chimamanda Ngozi Adichie",
  "price": 18.50
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
    "title": "The Thing Around Your Neck",
    "author": "Chimamanda Ngozi Adichie",
    "price": 18.50,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "message": "Book added successfully"
}
```

### 4. Update Book
```
PUT /api/books/:id
```

**Request body:**
```json
{
  "price": 20.00
}
```

### 5. Delete Book
```
DELETE /api/books/:id
```

### 6. Search Books
```
GET /api/books/search/query?q=searchTerm
```

**Example:**
```
GET /api/books/search/query?q=Achebe
```

Returns all books where title or author matches the search term.

## 🧪 Testing with cURL

### Add a book:
```bash
curl -X POST http://localhost:5000/api/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Half of a Yellow Sun",
    "author": "Chimamanda Ngozi Adichie",
    "price": 22.99
  }'
```

### Get all books:
```bash
curl http://localhost:5000/api/books
```

### Search:
```bash
curl "http://localhost:5000/api/books/search/query?q=Adichie"
```

### Update a book:
```bash
curl -X PUT http://localhost:5000/api/books/[BOOK_ID] \
  -H "Content-Type: application/json" \
  -d '{"price": 25.00}'
```

### Delete a book:
```bash
curl -X DELETE http://localhost:5000/api/books/[BOOK_ID]
```

## 📝 Book Model Schema

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| title | String | Yes | Max 100 characters |
| author | String | Yes | Max 50 characters |
| price | Number | Yes | Must be ≥ 0 |
| createdAt | Date | Auto | Timestamp |
| updatedAt | Date | Auto | Timestamp |

## 🔧 Project Structure

```
bookstore-api/
├── server.js              # Main Express server
├── package.json           # Dependencies
├── .env.example           # Environment variables template
├── Model/
│   └── Book.js            # Mongoose Book schema
└── routes/
    └── books.js           # API endpoints
```

## 🚨 Error Handling

All errors return a structured response:

```json
{
  "success": false,
  "error": "Error message here"
}
```

Common errors:
- **400**: Invalid request data (missing required fields)
- **404**: Book not found
- **500**: Server error

## 📦 Dependencies

- **express**: Web framework
- **mongoose**: MongoDB object modeling
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment variable management
- **nodemon**: Development auto-reload (devDependency)

## 🎯 Next Steps

- Integrate authentication (JWT)
- Add book categories/genres
- Implement pagination for large datasets
- Add unit and integration tests
- Deploy to production (Heroku, Railway, Vercel, etc.)

## 📄 License

MIT

---

**Built for Mugisha's Bookstore in Kigali, Rwanda** 📚🇷🇼# mugisha-book-store
