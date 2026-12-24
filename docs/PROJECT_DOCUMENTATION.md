DARSHANEASE

Hassle-Free Temple Darshan Booking

1. INTRODUCTION

Project Title

DarshanEase – Hassle-Free Temple Darshan Booking.

Team Members

1. Pothala Sravani – Project Leader
2. K. Sireesha – Team Member
3. K. Hasini – Team Member
4. T. Hasini – Team Member
5. S. Haripriya – Team Member

Introduction

DarshanEase is a web-based Temple Darshan Booking and Pilgrimage Management System. It helps devotees explore popular temples, view temple information, and book darshan tickets online. The system aims to reduce manual booking efforts and provide a simple and convenient experience.

2. SYSTEM REQUIREMENTS

Hardware Requirements

- Processor: Intel Core i3 or above.
- RAM: Minimum 4 GB.
- Storage: Minimum 10 GB free space.
- Internet connection.
- Keyboard, mouse and display.

Software Requirements

- Operating System: Windows 10/11.
- Frontend: React.js, HTML, CSS, JavaScript.
- Backend: Node.js and Express.js.
- Database: MongoDB.
- Code Editor: Visual Studio Code.
- Browser: Google Chrome or Microsoft Edge.
- API Testing: Postman.
- Version Control: Git and GitHub.

3. PROJECT ARCHITECTURE

Technical Architecture

DarshanEase follows a client-server architecture.

1. The user interacts with the React frontend.
2. The frontend sends HTTP requests to the Express backend.
3. The backend processes requests using Node.js.
4. MongoDB stores and retrieves application data.
5. The backend sends responses to the frontend.

ER Diagram

Main entities:

- User
- Temple
- Booking

Relationships:

- A user can have multiple bookings.
- A temple can have multiple bookings.
- Each booking belongs to a user and a temple.

Key Features

- User registration and login.
- View available temples.
- View temple locations.
- Select a temple for darshan.
- Enter devotee details.
- Select darshan date and ticket quantity.
- View booking confirmation.
- View booking history.

Roles and Responsibilities

- Devotee: Register, login, explore temples and book darshan.
- Organizer: Manage temple information and darshan details.
- Administrator: Manage users, organizers and platform information.

User Flow Diagram

1. Open DarshanEase website.
2. Navigate to Login.
3. Login or register.
4. View available temples.
5. Select a temple.
6. Enter booking details.
7. Submit the booking.
8. View booking confirmation.

4. MVC PATTERN

Frontend

React.js is used to develop the user interface. React components manage application pages and user interactions.

Backend

Node.js and Express.js handle API requests, authentication and application logic.

Database

MongoDB is used to store user, temple and booking information. Mongoose is used for database modelling where applicable.

5. PROJECT SETUP AND CONFIGURATION

Prerequisites

- Node.js and npm.
- MongoDB database.
- Visual Studio Code.
- Git and GitHub.
- Web browser.

Installation

1. Clone the project from GitHub.
2. Open the project in Visual Studio Code.
3. Open the backend folder.
4. Run "npm install".
5. Configure the environment variables in ".env".
6. Start the backend using "npm start".
7. Open the frontend folder.
8. Run "npm install".
9. Start the frontend using "npm run dev".

Environment Variables

- MONGO_URI – MongoDB connection string.
- JWT_SECRET – Authentication secret.
- PORT – Backend server port.
- VITE_API_URL – Backend API URL used by the frontend.

6. FOLDER STRUCTURE

Client (Frontend)

- frontend/
  - src/
  - assets/
  - components/
  - App.jsx
  - App.css
  - main.jsx
  - package.json

Server (Backend)

- backend/
  - models/
  - routes/
  - controllers/
  - middleware/
  - .env
  - server.js
  - package.json

7. BACKEND DEVELOPMENT

Backend Technologies

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token
- bcryptjs

API Endpoints

Method| Endpoint| Purpose
GET| /| Check backend server
POST| /api/auth/register| Register user
POST| /api/auth/login| Login user
GET| /api/temples| Retrieve temple details
/api/bookings| Booking routes| Booking operations

Note: The exact HTTP methods and booking route paths should be updated according to the final implemented bookingRoutes.js.

Authentication and Authorization

- User passwords are hashed using bcryptjs.
- JSON Web Tokens are used for authentication.
- User roles include devotee, organizer and admin.
- Environment variables are used to protect sensitive configuration details.

8. DATABASE DEVELOPMENT

Database Setup

MongoDB is used as the database for storing application information. The application connects to MongoDB using the configured connection string.

Schemas and Models

User Model

- name
- email
- password
- role
- timestamps

Temple Collection

- name
- location
- image
- map

Booking Model
Booking details are maintained through the booking model. The final field list should match the implemented Booking.js schema.

9. FRONT-END DEVELOPMENT

Component Hierarchy

The React frontend provides the following application pages and sections:

- Welcome page.
- Login page.
- Registration page.
- Home page.
- Temples section.
- Darshan booking form.
- My Bookings page.

API Integration

The frontend communicates with the backend using HTTP requests. The backend URL is configured through the Vite environment variable "VITE_API_URL".

React state and effect hooks are used to manage form values and retrieve temple information.

10. SCREENSHOTS & DEMO

Application Screenshots

Add screenshots of:

1. Welcome page.
2. Login page.
3. Registration page.
4. Home page.
5. Popular Temples section.
6. Darshan Booking form.
7. Booking confirmation.
8. My Bookings page.

Demo Link

Live Application:
https://darshanease-frontend-roan.vercel.app

Backend:
https://darshanease-backend-h5vj.onrender.com

GitHub Repository:
https://github.com/pothalasravani55-bit/DarshanEase

11. FUTURE ENHANCEMENTS

- Online payment gateway integration.
- QR code-based ticket verification.
- PDF ticket generation and download.
- Email and SMS booking notifications.
- Real-time availability of darshan slots.
- Advanced admin dashboard.
- Mobile application support.
- Multi-language support.