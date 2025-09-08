# Student API 🎓
A simple REST API built with [NestJS](https://nestjs.com/) and MongoDB using Mongoose. This project is part of my internship learning phase and demonstrates the fundamentals of building a CRUD API.

## Features ✨
- Create a new student
- Retrieve all students with pagination and filtering by department
- Retrieve a student by ID
- Update student details
- Delete a student

## Project Structure 📂
src/  
│── student/  
│   ├── dto/  
│   │   ├── create-student.dto.ts      # Data Transfer Object for creating students  
│   │   ├── update-student.dto.ts      # DTO for updating students  
│   ├── schema/  
│   │   └── student.schema.ts          # Student Mongoose schema & model  
│   ├── student.controller.ts          # Handles incoming requests & responses  
│   ├── student.module.ts              # Binds schema, service & controller together  
│   ├── student.service.ts             # Business logic & database interactions  
│  
├── app.module.ts                      # Root module  
├── main.ts                            # Entry point of the application

## Getting Started 🚀
Prerequisites: Node.js (>= 16.x), MongoDB running locally or in the cloud (e.g. MongoDB Atlas), npm or yarn package manager.

Installation:
```bash
git clone https://github.com/your-username/student-api.git
cd student-api
npm install

Environment Variables

Create a .env file in the root of the project and add the following:

MONGO_URI=mongodb://localhost:27017/studentdb
PORT=3000


Update values as needed for your environment.
The API will be available at http://localhost:3000.

API Endpoints

POST /students → Create a new student

GET /students → Get all students (supports pagination & filtering by department)

GET /students/:id → Get a student by ID

PATCH /students/:id → Update a student by ID

DELETE /students/:id → Delete a student by ID

Example with pagination and filtering:

GET /students?page=2&limit=10&department=MECHANICAL
