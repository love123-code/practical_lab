# Course Enrollment API

A RESTful API for managing course enrollments built with Express.js and MongoDB.

## Features

- Full CRUD operations for courses
- Input validation with detailed error messages
- MongoDB with Mongoose ODM
- Bonus endpoint for filtering cheap courses

## Course Schema

```json
{
  "courseName": "String (required)",
  "trainer": "String (required)",
  "duration": "Number > 0 (required)",
  "fees": "Number > 0 (required)"
}
```

## Prerequisites

- Node.js (v14+)
- MongoDB (local or cloud)

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and configure:
   ```bash
   cp .env.example .env
   ```
4. Update MongoDB connection string if needed
5. Start the server:
   ```bash
   npm run dev
   ```

The API will run on `http://localhost:3000`

## API Endpoints

### Create Course
**POST** `/courses`

```json
{
  "courseName": "Web Development",
  "trainer": "John Doe",
  "duration": 3,
  "fees": 4500
}
```

### Get All Courses
**GET** `/courses`

### Get Single Course
**GET** `/courses/:id`

### Update Course
**PUT** `/courses/:id`

```json
{
  "fees": 5000
}
```

### Delete Course
**DELETE** `/courses/:id`

### Get Cheap Courses (Bonus)
**GET** `/courses/cheap`

Returns all courses with fees less than 5000.

## Validation Rules

- All fields are required
- `duration` must be a number > 0
- `fees` must be a number > 0
- String fields cannot be empty

## Error Responses

All endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "errors": ["detailed error list"] // for validation
}
```

## Success Responses

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {} // course object(s)
}
```
