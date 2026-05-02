# API Testing Guide

## Prerequisites
- Ensure MongoDB is running (local or cloud)
- Server must be running: `npm run dev`

## Testing with cURL

### 1. Create a Course (POST /courses)
```bash
curl -X POST http://localhost:3000/courses \
  -H "Content-Type: application/json" \
  -d '{
    "courseName": "Web Development Bootcamp",
    "trainer": "John Smith",
    "duration": 12,
    "fees": 4500
  }'
```

Expected: `201 Created` with course data including `_id`

### 2. Get All Courses (GET /courses)
```bash
curl http://localhost:3000/courses
```

Expected: `200 OK` with array of courses

### 3. Get Single Course (GET /courses/:id)
```bash
curl http://localhost:3000/courses/<course_id>
```

Expected: `200 OK` with course data or `404 Not Found`

### 4. Update Course (PUT /courses/:id)
```bash
curl -X PUT http://localhost:3000/courses/<course_id> \
  -H "Content-Type: application/json" \
  -d '{
    "fees": 5500,
    "duration": 14
  }'
```

Expected: `200 OK` with updated course data

### 5. Delete Course (DELETE /courses/:id)
```bash
curl -X DELETE http://localhost:3000/courses/<course_id>
```

Expected: `200 OK` with success message

### 6. Get Cheap Courses (GET /courses/cheap)
```bash
curl http://localhost:3000/courses/cheap
```

Expected: `200 OK` with courses where fees < 5000

## Validation Tests (Should Fail)

### Missing Required Fields
```bash
curl -X POST http://localhost:3000/courses \
  -H "Content-Type: application/json" \
  -d '{
    "courseName": "",
    "trainer": "",
    "duration": 0,
    "fees": -100
  }'
```

Expected: `400 Bad Request` with validation errors

### Invalid Duration (0 or negative)
```bash
curl -X POST http://localhost:3000/courses \
  -H "Content-Type: application/json" \
  -d '{
    "courseName": "Test Course",
    "trainer": "Test Trainer",
    "duration": 0,
    "fees": 1000
  }'
```

Expected: `400 Bad Request`

### Invalid Fees (0 or negative)
```bash
curl -X POST http://localhost:3000/courses \
  -H "Content-Type: application/json" \
  -d '{
    "courseName": "Test Course",
    "trainer": "Test Trainer",
    "duration": 10,
    "fees": 0
  }'
```

Expected: `400 Bad Request`

## Using the Test Script

Run automated tests with:
```bash
node test-api.js
```

This will:
1. Create a course
2. Test validation
3. Fetch all courses
4. Fetch single course
5. Update course
6. Fetch cheap courses
7. Delete course
8. Verify deletion

## Example Success Response

```json
{
  "success": true,
  "message": "Course created successfully",
  "data": {
    "_id": "65f1234567890123456789abc",
    "courseName": "Web Development Bootcamp",
    "trainer": "John Smith",
    "duration": 12,
    "fees": 4500,
    "createdAt": "2024-03-15T10:30:00.000Z",
    "updatedAt": "2024-03-15T10:30:00.000Z",
    "__v": 0
  }
}
```

## Example Error Response

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    "Duration is required and must be a number greater than 0",
    "Fees are required and must be a number greater than 0"
  ]
}
```
