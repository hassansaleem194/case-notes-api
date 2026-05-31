# Case Notes API

A RESTful API built using Node.js, Express, and MongoDB for managing user-associated notes.

## Overview

This project was built to strengthen my understanding of Node.js, API design, and backend development. It allows notes to be created, retrieved, and filtered for a specific user.

The application follows an MVC-inspired structure, separating routes, controllers, service logic, and data access to improve maintainability and testability.

## Features

- Create notes for a user
- Retrieve notes for a user
- Filter notes by:
  - Type
  - Keyword
  - Date range
- Input validation
- Centralised error handling
- Automated tests using Jest and Supertest
- MongoDB persistence

## Technologies

- Node.js
- Express
- MongoDB
- Mongoose
- Jest
- Supertest
- Docker

## API Endpoints

### Create Note

```http
POST /users/:userId/notes
```

Example request:

```json
{
  "type": "communication",
  "text": "User reported a change of address"
}
```

### Retrieve Notes

```http
GET /users/:userId/notes
```

### Filter by Type

```http
GET /users/:userId/notes?type=update
```

### Filter by Keyword

```http
GET /users/:userId/notes?keyword=address
```

### Filter by Date Range

```http
GET /users/:userId/notes?from=2026-05-01&to=2026-05-31
```

## Project Structure

```txt
src/
├── routes/
├── controllers/
├── services/
├── models/
└── middleware/
```

### Responsibilities

- Routes define available endpoints.
- Controllers handle HTTP requests and responses.
- Services contain business logic.
- Models define MongoDB document structure.
- Middleware handles cross-cutting concerns such as error handling.

## Testing

Run tests:

```bash
npm test
```

The test suite verifies:

- Note creation
- Note retrieval
- Filtering behaviour
- Validation scenarios

## Running Locally

Start MongoDB:

```bash
docker run -d --name case-notes-mongo -p 27017:27017 mongo
```

Start the API:

```bash
npm run dev
```

The API will be available at:

```txt
http://localhost:3000
```