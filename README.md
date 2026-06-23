# 📌 SARMS - Student Academic Records Management System

A role-based academic management REST API built with Node.js and Express for managing courses, assignments, and student submissions.

---

## Overview

SARMS is a backend system designed to simulate a real academic environment where administrators, lecturers, and students interact through a structured API.

It demonstrates authentication, authorization, and full CRUD operations in a modular Express.js architecture.

---

## Features

### 🔐 Authentication & Security

- User registration and login
- JWT-based authentication
- Password hashing with bcrypt
- Role-Based Access Control (Admin, Lecturer, Student)
- Secure HTTP headers using Helmet

---
  
### 🎓 Academic Management

#### 📚 Courses

- Create, update, delete courses
- Search courses by title
- Pagination support
  
#### 📝 Assignments

- Create assignments per course
- Filter assignments by course
- Full CRUD operations

#### 📤 Submissions

- Students submit assignments
- Prevent duplicate submissions
- Lecturers can grade submissions
- Feedback system for grading

#### ⚙️ API Features

- Pagination (page & limit)
- Search functionality
- Filtering by course
- Centralized error handling
- Input validation middleware
- Async handler utility
- Consistent API response structure

#### Tech Stack

- Node.js
- Express.js
- JSON Web Token (JWT)
- bcrypt
- Joi (validation)
- Helmet (security middleware)
- UUID

#### 📁 Project Structure

``` markdown

SARMS/
│
├── src/
│   ├── controllers/
│   ├── data/
│   ├── middleware/
│   ├── routes/
│   ├── utils/
│   ├── validation/
│   └── app.js
│
├── package.json
├── .env
└── README.md

```

#### 🔗 API Endpoints

##### Auth Routes

```http
POST   /api/v1/auth/register
POST   /api/v1/auth/login
```

---

##### Courses

```http
GET    /api/v1/courses
POST   /api/v1/courses
GET    /api/v1/courses/:id
PATCH  /api/v1/courses/:id
DELETE /api/v1/courses/:id

```

Supports:

- ?search=keyword
- ?page=1&limit=10

---

##### Assignments

```http

GET    /api/v1/assignments
POST   /api/v1/assignments
GET    /api/v1/assignments/:id
PATCH  /api/v1/assignments/:id
DELETE /api/v1/assignments/:id

```

Supports:

- ?courseId=xxx
- ?page=1&limit=10
  
---

#### Submissions

```http
POST   /api/v1/submissions
GET    /api/v1/submissions
GET    /api/v1/submissions/:id
PATCH  /api/v1/submissions/:id/grade

```

#### Recommended Testing Order

```markdown
1. Register Admin
2. Register Lecturer
3. Register Student
4. Login Admin
5. Login Lecturer
6. Login Student
7. Create Course
8. Get Courses
9. Create Assignment
10. Get Assignments
11. Student Submit Assignment
12. Lecturer View Submission
13. Lecturer Grade Submission

```

#### Complete SARMS API testing guide

##### 1. Register User

```http

POST /api/v1/auth/register
```

Body:

```json

Admin
{
  "name": "Admin User",
  "email": "admin@gmail.com",
  "password": "123456",
  "role": "admin"
}
Lecturer
{
  "name": "Dr. John",
  "email": "lecturer@gmail.com",
  "password": "123456",
  "role": "lecturer"
}
Student
{
  "name": "Peter Student",
  "email": "student@gmail.com",
  "password": "123456",
  "role": "student"
}

```

---

##### 2. Login User

Request

```http
POST /api/v1/auth/login
```

Body:

```json

{
  "email": "lecturer@gmail.com",
  "password": "123456"
}
Response
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "jwt-token-here"
  }
}
```

Copy the token.

##### 3 Create Course

Only:

Admin
Lecturer

can create courses.

Request

```http
POST /api/v1/courses
```

Headers
Authorization: Bearer YOUR_TOKEN
Body

```json
{
  "courseCode": "CSC401",
  "title": "Backend Development",
  "description": "Node.js and Express fundamentals"
}
```

##### 4. Get All Courses

 Course Pagination
Request

```http
GET /api/v1/courses?page=1&limit=2
```

Response

```json
{
  "success": true,
  "page": 1,
  "limit": 2,
  "total": 5,
  "totalPages": 3,
  "data": [
    {}
  ]
}
```

---

##### 5 Search Courses

Request

```http
GET /api/v1/courses?search=backend
```

Headers
Authorization: Bearer YOUR_TOKEN

##### 6 Get Course By ID

First copy a course id.

Example:

```uuid
b9f62c40-a8bc-4c5d-bb76-123456789
```

Request

```http
GET /api/v1/courses/b9f62c40-a8bc-4c5d-bb76-123456789
```

##### 7. Update Course

Request

```http
PATCH /api/v1/courses/:id
```

Example:

```http
PATCH /api/v1/courses/b9f62c40-a8bc-4c5d-bb76-123456789
```

Body

```json
{
  "title": "Advanced Backend Development"
}
```

##### 8 Delete Course

Request

```http
DELETE /api/v1/courses/:id
```

Example:

```hettp
DELETE /api/v1/courses/b9f62c40-a8bc-4c5d-bb76-123456789
```

##### 9 Create Assignment

Only:

Admin
Lecturer
Request

```http
POST /api/v1/assignments
```

Body

```json
{
  "courseId": "COURSE_ID_HERE",
  "title": "JWT Authentication Assignment",
  "description": "Implement login and token generation",
  "dueDate": "2026-08-01"
}
```

##### 10 Get All Assignments

Request

```http
GET /api/v1/assignments
```

##### 11. Filter Assignments

Request

```http
GET /api/v1/assignments?courseId=COURSE_ID_HERE
```

##### 12 Pagination + Filtering

Request

```http
GET /api/v1/assignments?courseId=COURSE_ID_HERE&page=1&limit=2
```

##### 13. Get Assignment By ID

Request

```http
GET /api/v1/assignments/ASSIGNMENT_ID
```

##### 14  Update Assignment

Request

```http
PATCH /api/v1/assignments/ASSIGNMENT_ID
```

Body

```json
{
  "title": "Updated Assignment"
}
```

##### 15  Delete Assignment

Request

```http
DELETE /api/v1/assignments/ASSIGNMENT_ID
```

##### 16 Create Submission

Only:

Student
Request

```http
POST /api/v1/submissions
```

Body

```json
{
  "assignmentId": "ASSIGNMENT_ID_HERE",
  "submissionText": "My completed assignment solution"
}
```

##### 17  Get All Submissions

Request

```http
GET /api/v1/submissions
```

Behaviour

Student:

Only sees own submissions

Admin/Lecturer:

Sees all submissions

##### 19. Get Submission By ID

Request

```http
GET /api/v1/submissions/SUBMISSION_ID
```

##### 20 Grade Submission

Only:

Admin
Lecturer
Request

```http
PATCH /api/v1/submissions/SUBMISSION_ID/grade
```

Body

```json
{
  "grade": 85,
  "feedback": "Good implementation of JWT authentication"
}
Response
{
  "success": true,
  "message": "Submission graded successfully",
  "data": {
    "grade": 85,
    "feedback": "Good implementation of JWT authentication"
  }
}
```

---

#### ⚙️ Installation

``` bash
git clone https://github.com/ikechukwuAgu/sarms-backend-api
cd sarms
npm install
npm run dev
```

---

#### Environment Variables

```env
Create a .env file:

PORT=3080
JWT_SECRET=your_secret_key
```

---

### Future Improvements

- PostgreSQL database integration
- File upload system (assignments/documents)
- Email notifications for grading
- Role-based dashboards (frontend)

---

#### Author

Ikechukwu Agu

GitHub: https://github.com/ikechukwuAgu

---
