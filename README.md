# Post Manager (Node.js + Express)

Simple, beginner-friendly CRUD API built with **Node.js** and **Express**.  
Posts are stored in a local **JSON file**, no database required.

Each post has:
- `id` (number)
- `title` (string)
- `content` (string)

## Folder Structure

```text
post-manager/
  data/
    posts.json          # JSON file where posts are stored
  src/
    controllers/
      postController.js # Request handlers (business logic)
    data/
      postRepository.js # Reads/writes posts.json using async/await
    middleware/
      errorHandler.js   # Central error handling middleware
    routes/
      posts.js          # /posts routes
    server.js           # Express app entry point
  package.json
  README.md
```

## Prerequisites

- Node.js (v16 or later recommended)
- npm (comes with Node.js)

## Install Dependencies

In a terminal, from the project root:

```bash
npm install
```

## Run the Project

### Development (auto-restart with nodemon)

```bash
npm run dev
```

### Production/simple run

```bash
npm start
```

By default, the API runs on `http://localhost:3000`.

## REST API Routes

Base URL: `http://localhost:3000`

### 1. Get all posts

- **Method**: `GET`
- **URL**: `/posts`

**Response (200)**:

```json
[
  {
    "id": 1,
    "title": "First post",
    "content": "Hello world"
  }
]
```

### 2. Get a single post

- **Method**: `GET`
- **URL**: `/posts/:id`

Example:

`GET /posts/1`

**Responses**:
- `200` with a post object if found
- `404` if the post does not exist

### 3. Create a new post

- **Method**: `POST`
- **URL**: `/posts`
- **Body (JSON)**:

```json
{
  "title": "My first post",
  "content": "This is a test"
}
```

**Responses**:
- `201` with the created post
- `400` if `title` or `content` is missing

### 4. Update an existing post

- **Method**: `PUT`
- **URL**: `/posts/:id`
- **Body (JSON)**:

```json
{
  "title": "Updated title",
  "content": "Updated content"
}
```

**Responses**:
- `200` with the updated post
- `400` if `title` or `content` is missing, or id is invalid
- `404` if the post does not exist

### 5. Delete a post

- **Method**: `DELETE`
- **URL**: `/posts/:id`

**Responses**:
- `204` if deletion was successful
- `400` if id is invalid
- `404` if the post does not exist

## Error Handling

- All route handlers use **async/await**.
- Errors are passed to a central error handler (`src/middleware/errorHandler.js`).
- On unexpected server errors, you get a JSON response:

```json
{
  "error": "Something went wrong on the server."
}
```

You can test the API using tools like Postman, Insomnia, or VS Code REST client.

