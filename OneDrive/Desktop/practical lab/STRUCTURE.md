# Project Structure

```
practical-lab/
├── server.js          # Main application file with all routes and middleware
├── package.json       # Dependencies and scripts
├── .env              # Environment variables (MONGODB_URI, PORT)
├── .env.example      # Example environment configuration
├── .gitignore        # Git ignore patterns
├── node_modules/     # Installed dependencies
├── README.md         # Project documentation
├── TESTING.md        # API testing guide with cURL examples
└── test-api.js       # Automated test script
```

## Architecture

### server.js Structure

1. **Imports & Setup** (lines 1-10)
   - dotenv for environment variables
   - express framework
   - mongoose for MongoDB
   - cors for cross-origin requests

2. **Middleware** (lines 12-14)
   - CORS enabled
   - JSON body parser

3. **Database Connection** (lines 16-19)
   - Connects to MongoDB using MONGODB_URI

4. **Course Schema** (lines 21-40)
   - Defines Course model with validation
   - Required fields: courseName, trainer, duration, fees
   - Validators: min values, string trimming, timestamps

5. **Validation Middleware** (lines 42-64)
   - Custom validation before POST/PUT
   - Checks all fields are present and valid
   - Returns 400 with error details if validation fails

6. **API Routes** (lines 66-173)
   - POST `/courses` - Create course (with validation)
   - GET `/courses` - List all courses (sorted by date)
   - GET `/courses/:id` - Get single course by ID
   - PUT `/courses/:id` - Update course (with validation)
   - DELETE `/courses/:id` - Delete course
   - GET `/courses/cheap` - Get courses with fees < 5000

7. **Error Handling** (lines 175-181)
   - Global error handler
   - Returns 500 for server errors
   - Detailed errors only in development

8. **404 Handler** (lines 183-186)
   - Catches undefined routes

9. **Server Start** (lines 188-190)
   - Listens on configured PORT

## Key Features

### Validation
- All fields required
- `duration` must be > 0
- `fees` must be > 0
- Custom validation middleware provides detailed error messages

### Error Handling
- 400: Bad Request / Validation errors
- 404: Not Found
- 500: Internal Server Error
- Consistent JSON response format

### Data Integrity
- Mongoose validators enforce constraints at database level
- Timestamps automatically added (createdAt, updatedAt)
- ObjectId validation for route parameters

## Running the Application

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

## Testing

See `TESTING.md` for detailed testing instructions.

Quick test with automated script:
```bash
node test-api.js
```
