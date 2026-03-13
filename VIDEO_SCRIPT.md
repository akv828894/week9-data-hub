# 3-Minute Demo Script

## Intro

"This is my Week 9 Fullstack project, The Data Hub. It is a REST API server built with Node.js and Express. The server runs on port 5000 and stores blog posts in an in-memory array."

## Feature Walkthrough

1. Show the terminal where `npm run dev` is running.
2. Open Postman and send `POST /posts` with a sample JSON body.
3. Send `GET /posts` and point out the created post.
4. Copy the `id`, then send `DELETE /posts/:id`.
5. Send `GET /posts` again and show that the data is removed.
6. Send `POST /login` and show the mock JWT-style token.

## Code Highlight

"The main logic is split into three parts. The Express routes and validation are in `src/app.js`, the in-memory data store is in `src/data/blogStore.js`, and the custom logger middleware is in `src/middleware/requestLogger.js`."

## Closing

"This project covers CRUD routes, middleware, request handling, validation, and fake authentication. I also added local API checks to verify the main flows before submission."
