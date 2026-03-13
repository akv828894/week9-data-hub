# The Data Hub

Week 9 Fullstack internship project built with Node.js and Express. The API manages blog posts in an in-memory array and includes a mock login route for authentication practice.

## Features

- Express server running on port `5000`
- Full CRUD blog routes
- In-memory mock database using `let blogPosts = []`
- Custom request logger middleware
- Fake authentication with a mock JWT-style token
- Automated API checks using Node and `assert`

## Project Structure

```text
week9-data-hub/
  src/
    app.js
    data/blogStore.js
    middleware/requestLogger.js
  tests/api.test.js
  server.js
```

## Setup

```bash
npm install
npm run dev
```

The API will start at `http://localhost:5000`.

## Scripts

- `npm run dev` starts the server normally on port `5000`
- `npm run dev:watch` starts the server with `node --watch` when your environment supports watch mode
- `npm start` starts the server normally
- `npm test` runs automated route tests

## Postman

Import `The-Data-Hub.postman_collection.json` into Postman to get the main requests pre-configured.

## API Endpoints

### `GET /posts`

Returns all blog posts.

### `GET /posts/:id`

Returns a single blog post by ID.

### `POST /posts`

Creates a new post.

```json
{
  "title": "Node + Express Notes",
  "content": "This API stores posts in memory.",
  "author": "Aman"
}
```

### `PUT /posts/:id`

Updates one or more post fields.

```json
{
  "title": "Updated Title",
  "content": "Updated content"
}
```

### `DELETE /posts/:id`

Deletes a post by ID.

### `POST /login`

Returns a mock token for demo authentication.

```json
{
  "username": "aman.dev",
  "password": "secure-password"
}
```

## Postman Demo Flow

1. Send `POST /posts` to create a blog post.
2. Send `GET /posts` to show the saved data.
3. Copy the post `id` and send `DELETE /posts/:id`.
4. Send `GET /posts` again to prove the item was removed.
5. Send `POST /login` to show the fake authentication response.

## Notes

- Data resets every time the server restarts because there is no real database yet.
- JSON validation is included for cleaner error responses.
- The logger prints request method, URL, and timestamp for every incoming request.
