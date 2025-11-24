# API Documentation

Complete API documentation for the Full-Stack Application backend.

## Base URL

```
http://localhost:5000/api
```

## Authentication

Most endpoints require authentication using JWT tokens. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Endpoints

### Authentication

#### 1. Register User

**POST** `/auth/register`

Register a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Validation Rules:**
- `name`: Required, non-empty string
- `email`: Required, valid email format
- `password`: Required, minimum 6 characters

**Success Response (201):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64f1a2b3c4d5e6f7g8h9i0j1",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Error Response (400):**
```json
{
  "errors": [
    {
      "msg": "Email is required",
      "param": "email",
      "location": "body"
    }
  ]
}
```

---

#### 2. Login

**POST** `/auth/login`

Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Validation Rules:**
- `email`: Required, valid email format
- `password`: Required, non-empty string

**Success Response (200):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64f1a2b3c4d5e6f7g8h9i0j1",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Error Response (401):**
```json
{
  "message": "Invalid credentials"
}
```

---

### User Management

#### 3. Get Current User

**GET** `/users/me`

Get the authenticated user's profile information.

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "user": {
    "_id": "64f1a2b3c4d5e6f7g8h9i0j1",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Response (401):**
```json
{
  "message": "Authentication required"
}
```

---

#### 4. Update User Profile

**PUT** `/users/me`

Update the authenticated user's profile.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com"
}
```

**Validation Rules:**
- `name`: Optional, non-empty string if provided
- `email`: Optional, valid email format if provided

**Success Response (200):**
```json
{
  "success": true,
  "user": {
    "_id": "64f1a2b3c4d5e6f7g8h9i0j1",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Response (400):**
```json
{
  "message": "Email already in use"
}
```

---

### Task Management

#### 5. Get All Tasks

**GET** `/tasks`

Get all tasks for the authenticated user with optional filtering.

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `status` (optional): Filter by status (`pending`, `in-progress`, `completed`)
- `priority` (optional): Filter by priority (`low`, `medium`, `high`)
- `search` (optional): Search in title and description (case-insensitive)

**Example Request:**
```
GET /tasks?status=pending&priority=high&search=important
```

**Success Response (200):**
```json
{
  "success": true,
  "count": 2,
  "tasks": [
    {
      "_id": "64f1a2b3c4d5e6f7g8h9i0j2",
      "title": "Complete project",
      "description": "Finish the full-stack application",
      "status": "in-progress",
      "priority": "high",
      "user": "64f1a2b3c4d5e6f7g8h9i0j1",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

#### 6. Get Single Task

**GET** `/tasks/:id`

Get a specific task by ID.

**Headers:**
```
Authorization: Bearer <token>
```

**URL Parameters:**
- `id`: Task ID

**Success Response (200):**
```json
{
  "success": true,
  "task": {
    "_id": "64f1a2b3c4d5e6f7g8h9i0j2",
    "title": "Complete project",
    "description": "Finish the full-stack application",
    "status": "in-progress",
    "priority": "high",
    "user": "64f1a2b3c4d5e6f7g8h9i0j1",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "message": "Task not found"
}
```

---

#### 7. Create Task

**POST** `/tasks`

Create a new task.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "New Task",
  "description": "Task description (optional)",
  "status": "pending",
  "priority": "medium"
}
```

**Validation Rules:**
- `title`: Required, non-empty string
- `description`: Optional string
- `status`: Optional, must be one of: `pending`, `in-progress`, `completed` (default: `pending`)
- `priority`: Optional, must be one of: `low`, `medium`, `high` (default: `medium`)

**Success Response (201):**
```json
{
  "success": true,
  "task": {
    "_id": "64f1a2b3c4d5e6f7g8h9i0j2",
    "title": "New Task",
    "description": "Task description",
    "status": "pending",
    "priority": "medium",
    "user": "64f1a2b3c4d5e6f7g8h9i0j1",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Response (400):**
```json
{
  "errors": [
    {
      "msg": "Title is required",
      "param": "title",
      "location": "body"
    }
  ]
}
```

---

#### 8. Update Task

**PUT** `/tasks/:id`

Update an existing task.

**Headers:**
```
Authorization: Bearer <token>
```

**URL Parameters:**
- `id`: Task ID

**Request Body:**
```json
{
  "title": "Updated Task Title",
  "description": "Updated description",
  "status": "completed",
  "priority": "high"
}
```

**Validation Rules:**
- All fields are optional
- `title`: If provided, must be non-empty string
- `status`: If provided, must be one of: `pending`, `in-progress`, `completed`
- `priority`: If provided, must be one of: `low`, `medium`, `high`

**Success Response (200):**
```json
{
  "success": true,
  "task": {
    "_id": "64f1a2b3c4d5e6f7g8h9i0j2",
    "title": "Updated Task Title",
    "description": "Updated description",
    "status": "completed",
    "priority": "high",
    "user": "64f1a2b3c4d5e6f7g8h9i0j1",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-02T00:00:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "message": "Task not found"
}
```

---

#### 9. Delete Task

**DELETE** `/tasks/:id`

Delete a task.

**Headers:**
```
Authorization: Bearer <token>
```

**URL Parameters:**
- `id`: Task ID

**Success Response (200):**
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

**Error Response (404):**
```json
{
  "message": "Task not found"
}
```

---

## Error Handling

### Error Response Format

All error responses follow this structure:

```json
{
  "success": false,
  "message": "Error message here"
}
```

Or for validation errors:

```json
{
  "errors": [
    {
      "msg": "Error message",
      "param": "field_name",
      "location": "body"
    }
  ]
}
```

### HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (authentication required or invalid token)
- `404` - Not Found
- `500` - Internal Server Error

## Rate Limiting

Currently, there is no rate limiting implemented. Consider adding rate limiting for production use.

## CORS

CORS is enabled for all origins. In production, configure CORS to allow only specific origins.

## Testing with Postman

### Import Collection

1. Open Postman
2. Create a new collection named "Full-Stack App API"
3. Add the following requests:

### Example Postman Requests

#### 1. Register
- Method: POST
- URL: `http://localhost:5000/api/auth/register`
- Body (raw JSON):
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123"
}
```

#### 2. Login
- Method: POST
- URL: `http://localhost:5000/api/auth/login`
- Body (raw JSON):
```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

#### 3. Get Current User
- Method: GET
- URL: `http://localhost:5000/api/users/me`
- Headers:
  - `Authorization: Bearer <token_from_login>`

#### 4. Create Task
- Method: POST
- URL: `http://localhost:5000/api/tasks`
- Headers:
  - `Authorization: Bearer <token>`
- Body (raw JSON):
```json
{
  "title": "My First Task",
  "description": "This is a test task",
  "status": "pending",
  "priority": "medium"
}
```

#### 5. Get All Tasks
- Method: GET
- URL: `http://localhost:5000/api/tasks?status=pending&priority=high`
- Headers:
  - `Authorization: Bearer <token>`

## Notes

- JWT tokens expire after 7 days
- All timestamps are in ISO 8601 format (UTC)
- Task ownership is automatically assigned to the authenticated user
- Users can only access and modify their own tasks
- Password is never returned in API responses

