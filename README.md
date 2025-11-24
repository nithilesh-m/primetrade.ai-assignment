# Full-Stack Web Application

A scalable full-stack web application built with React.js frontend, Express.js backend, and MongoDB database. Features JWT-based authentication, CRUD operations for tasks, and a responsive UI with TailwindCSS.

## Features

### Frontend
- ✅ Responsive UI using TailwindCSS
- ✅ Login and Signup pages with client-side validation
- ✅ Protected routes (Dashboard and Profile)
- ✅ User profile management
- ✅ Task CRUD operations
- ✅ Search and filter functionality for tasks
- ✅ JWT-based authentication with logout

### Backend
- ✅ JWT-based authentication
- ✅ Password hashing with bcrypt
- ✅ User registration and login
- ✅ User profile endpoints
- ✅ Task CRUD operations
- ✅ MongoDB integration
- ✅ Input validation and error handling
- ✅ CORS setup

Here’s the output:

![ Screenshot](screenshots/1.png)
![ Screenshot](screenshots/2.png)
![ Screenshot](screenshots/3.png)
![ Screenshot](screenshots/4.png)

## Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── userController.js
│   │   │   └── taskController.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   ├── errorHandler.js
│   │   │   └── validation.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── Task.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── users.js
│   │   │   └── tasks.js
│   │   ├── utils/
│   │   │   └── jwt.js
│   │   ├── app.js
│   │   └── server.js
│   ├── package.json
│   └── .gitignore
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── TaskForm.jsx
    │   │   ├── TaskItem.jsx
    │   │   └── TaskList.jsx
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   ├── Dashboard.jsx
    │   │   └── Profile.jsx
    │   ├── services/
    │   │   ├── api.js
    │   │   ├── auth.js
    │   │   └── tasks.js
    │   ├── utils/
    │   │   └── ProtectedRoute.jsx
    │   ├── App.jsx
    │   ├── index.jsx
    │   └── index.css
    ├── package.json
    ├── tailwind.config.js
    ├── postcss.config.js
    └── .gitignore
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation & Setup

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/fullstack_app
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

4. Make sure MongoDB is running on your system, or update `MONGODB_URI` to point to your MongoDB Atlas connection string.

5. Start the backend server:
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional, defaults to localhost:5000):
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Usage

1. **Start MongoDB** (if using local installation)
2. **Start the backend server** (from `backend/` directory)
3. **Start the frontend** (from `frontend/` directory)
4. Open your browser and navigate to `http://localhost:3000`
5. **Sign up** for a new account or **login** with existing credentials
6. Access the **Dashboard** to create and manage tasks
7. Visit **Profile** to view and update your user information

## API Documentation

### Authentication Endpoints

#### Register User
- **POST** `/api/auth/register`
- **Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "token": "jwt_token_here",
    "user": {
      "id": "user_id",
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
  ```

#### Login
- **POST** `/api/auth/login`
- **Body:**
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "token": "jwt_token_here",
    "user": {
      "id": "user_id",
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
  ```

### User Endpoints

#### Get Current User
- **GET** `/api/users/me`
- **Headers:** `Authorization: Bearer <token>`
- **Response:**
  ```json
  {
    "success": true,
    "user": {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  }
  ```

#### Update User
- **PUT** `/api/users/me`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
  ```json
  {
    "name": "Jane Doe",
    "email": "jane@example.com"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "user": {
      "_id": "user_id",
      "name": "Jane Doe",
      "email": "jane@example.com",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  }
  ```

### Task Endpoints

#### Get All Tasks
- **GET** `/api/tasks`
- **Headers:** `Authorization: Bearer <token>`
- **Query Parameters:**
  - `status` (optional): `pending`, `in-progress`, `completed`
  - `priority` (optional): `low`, `medium`, `high`
  - `search` (optional): Search term for title/description
- **Response:**
  ```json
  {
    "success": true,
    "count": 2,
    "tasks": [
      {
        "_id": "task_id",
        "title": "Task Title",
        "description": "Task Description",
        "status": "pending",
        "priority": "medium",
        "user": "user_id",
        "createdAt": "2024-01-01T00:00:00.000Z",
        "updatedAt": "2024-01-01T00:00:00.000Z"
      }
    ]
  }
  ```

#### Get Single Task
- **GET** `/api/tasks/:id`
- **Headers:** `Authorization: Bearer <token>`
- **Response:**
  ```json
  {
    "success": true,
    "task": {
      "_id": "task_id",
      "title": "Task Title",
      "description": "Task Description",
      "status": "pending",
      "priority": "medium",
      "user": "user_id",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  }
  ```

#### Create Task
- **POST** `/api/tasks`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
  ```json
  {
    "title": "New Task",
    "description": "Task description",
    "status": "pending",
    "priority": "medium"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "task": {
      "_id": "task_id",
      "title": "New Task",
      "description": "Task description",
      "status": "pending",
      "priority": "medium",
      "user": "user_id",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  }
  ```

#### Update Task
- **PUT** `/api/tasks/:id`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
  ```json
  {
    "title": "Updated Task",
    "status": "in-progress",
    "priority": "high"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "task": {
      "_id": "task_id",
      "title": "Updated Task",
      "description": "Task description",
      "status": "in-progress",
      "priority": "high",
      "user": "user_id",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  }
  ```

#### Delete Task
- **DELETE** `/api/tasks/:id`
- **Headers:** `Authorization: Bearer <token>`
- **Response:**
  ```json
  {
    "success": true,
    "message": "Task deleted successfully"
  }
  ```

## Error Responses

All error responses follow this format:
```json
{
  "success": false,
  "message": "Error message here"
}
```

Common HTTP status codes:
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (authentication required)
- `404` - Not Found
- `500` - Internal Server Error

## Technologies Used

### Backend
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **CORS** - Cross-origin resource sharing

### Frontend
- **React.js** - UI library
- **React Router** - Routing
- **TailwindCSS** - Styling
- **Axios** - HTTP client

## Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Protected routes on frontend
- Authentication middleware on backend
- Input validation and sanitization
- CORS configuration

## Development

### Backend Development
- Uses `nodemon` for auto-restart during development
- Environment variables for configuration
- Error handling middleware
- Structured logging

### Frontend Development
- React development server with hot reload
- TailwindCSS for styling
- Axios interceptors for token management
- Protected route components

## License

ISC

## Support

For issues or questions, please check the code comments or create an issue in the repository.

