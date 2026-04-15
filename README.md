# TaskFlow - Task Manager API

A secure, full-featured Task Management System with RESTful API and modern web interface developed for Advanced Web Development - Midterm Terminal Assessment.

## Features

### Security
- JWT token-based authentication
- bcrypt password hashing (no plain text passwords)
- Protected API routes requiring Bearer token
- User data isolation (users only see their own tasks)

### RESTful API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/register | Create new user account |
| POST | /api/login | Login and receive JWT token |
| GET | /api/tasks | Retrieve all tasks for authenticated user |
| GET | /api/tasks/:id | Retrieve single task by ID |
| POST | /api/tasks | Create a new task |
| PUT | /api/tasks/:id | Update existing task |
| DELETE | /api/tasks/:id | Delete a task |

### Web Interface Features
- Full-screen responsive design with gradient theme
- User registration and login system
- Create tasks with title, description, due date, and priority (Low/Medium/High)
- Edit tasks (title, description, due date, and priority) via modal form
- Update task status (mark as complete or reopen)
- Delete tasks with confirmation dialog
- Filter tasks by status (All/Pending/Completed)
- Search tasks by title or description in real-time
- Real-time statistics (total tasks, pending, completed)
- Task details modal view
- User avatar and welcome message

### Data Validation
- Task title is required and cannot be empty
- Password must be at least 4 characters
- Username must be unique
- Status values restricted to 'pending' or 'completed'
- Input sanitization to prevent malicious data

## Technologies Used

| Technology | Purpose |
|------------|---------|
| Node.js | JavaScript runtime environment |
| Express.js | Web framework for building RESTful API |
| JWT (jsonwebtoken) | Token-based authentication |
| bcrypt | Password hashing (10 salt rounds) |
| UUID | Generate unique task and user IDs |
| CORS | Cross-origin resource sharing |
| HTML5/CSS3 | Web interface structure and styling |
| Vanilla JavaScript | Client-side interactivity and API calls |

## Installation Guide

### Prerequisites
- Node.js (v14 or higher)
- npm (Node package manager)
- Git (for cloning repository)

### Step-by-Step Installation

1. **Clone the repository**
```bash
git clone https://github.com/Manalili-Nics/taskflow-task-manager-api.git
