# User Management API

A RESTful API for managing users, built with Express 5 and Node.js. Provides CRUD operations for user resources with input validation and in-memory storage.

## Prerequisites

- Node.js >= 18.x

## Installation

```bash
npm install
```

## Running the Server

```bash
npm start
```

The server starts on port 3000 by default. Set the `PORT` environment variable to use a different port:

```bash
PORT=8080 npm start
```

## Running Tests

```bash
npm test
```

Tests run with Jest and include coverage reporting.

## Project Structure

```
src/
  index.js          # Server entry point — starts Express on the configured port
  app.js            # Express app setup — JSON parsing, request logging, route mounting
  store.js          # In-memory data store — CRUD operations backed by a Map
  routes/
    users.js        # User route handlers — validation and HTTP endpoints for /api/users
```

## API Overview

All endpoints are under `/api/users`. See [API.md](API.md) for full documentation.

| Method | Path             | Description       |
|--------|------------------|-------------------|
| POST   | /api/users       | Create a user     |
| GET    | /api/users       | List all users    |
| GET    | /api/users/:id   | Get a user by ID  |
| PUT    | /api/users/:id   | Update a user     |
| DELETE | /api/users/:id   | Delete a user     |
