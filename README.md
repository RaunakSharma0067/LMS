# Library Management System

## Overview

Library Management System is a Node.js and Express.js based web application developed to simplify library operations. It allows administrators to manage books and students while enabling students to register, log in, issue books, and return them. The application uses MongoDB for data storage and EJS as the templating engine.

## Features

- Student Registration
- Student Login
- Admin Login
- Password Hashing using bcrypt
- Cookie-based Authentication
- Add New Books
- View Available Books
- Issue Books
- Return Books
- Automatic Book Quantity Update
- Welcome Email using Nodemailer
- PDF Attachment Support
- Duplicate Email Validation
- Error Handling
- Terms and Conditions Page

## Technology Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- EJS
- Bootstrap 5
- bcrypt
- cookie-parser
- Nodemailer
- dotenv

## Project Structure

```
Library Management System
│
├── config
├── controller
├── model
├── routes
├── views
├── assets
├── public
├── .env
├── .gitignore
├── package.json
└── server.js
```

## Installation

Clone the repository

```bash
git clone https://github.com/RaunakSharma0067/Library-Management-System.git
```

Move to project folder

```bash
cd Library-Management-System
```

Install dependencies

```bash
npm install
```

Create a .env file

```
PORT=5045

MONGODB_URI=mongodb://localhost:27017/LibraryManagementSystem

EMAILSENDINGID=your_email@gmail.com
EMAILPASSWORD=your_app_password
COOKIE_SECRET=your_cookie_secret
```

Start the application

```bash
npm run dev
```

Open the browser

```
http://localhost:5045
```

## Application Modules

### Student

- Register
- Login
- Issue Books
- Return Books
- View Library Terms

### Admin

- Login
- Add Books
- View Books
- Manage Inventory

## Security

- Passwords are encrypted using bcrypt.
- Cookie-based authentication is implemented using cookie-parser.
- Environment variables are stored in a .env file.
- Duplicate email registration is prevented.

## Future Improvements

- JWT Authentication
- Forgot Password
- Reset Password
- Email Verification
- Admin Dashboard
- Student Dashboard
- Book Search
- Fine Calculation
- Book Reservation
- Profile Management

## Author

Raunak Sharma
BCA Student
MERN Stack Developer
