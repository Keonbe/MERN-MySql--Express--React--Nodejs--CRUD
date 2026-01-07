# 📱 MERN User Management System

**A full-stack CRUD application for managing user data built with MySQL, Express.js, React, and Node.js**

![React](https://img.shields.io/badge/React-19.2.3-blue?style=for-the-badge&logo=react&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-18.x+-green?style=for-the-badge&logo=node.js&logoColor=white) ![Express](https://img.shields.io/badge/Express-5.2.1-black?style=for-the-badge&logo=express&logoColor=white) ![MySQL](https://img.shields.io/badge/MySQL-8.0+-orange?style=for-the-badge&logo=mysql&logoColor=white)

---

## 📋 Table of Contents

- [Project Overview](#-project-overview)
- [System Features](#-system-features)
- [Key Components](#-key-components)
- [System Architecture](#-system-architecture)
- [Installation Guide](#-installation-guide)
- [Database Schema](#-database-schema)
- [API Documentation](#-api-documentation)
- [Troubleshooting](#-troubleshooting)
- [Development Guidelines](#-development-guidelines)
- [Video Tutorial](#-video-tutorial)
- [License](#-license)

---

## 📋 Project Overview

This is a full-stack **User Management CRUD (Create, Read, Update, Delete)** application developed as an experimental project exploring the MERN stack (MySQL, Express.js, React, Node.js). The system demonstrates a complete client-server architecture with a relational database backend, enabling users to perform all basic CRUD operations on user records.

### What It Does

This application provides a complete user management interface where users can:
- **View** all users in a responsive table format with real-time data fetching
- **Create** new users by submitting a form with name and email validation
- **Read** individual user details on a dedicated details page
- **Update** existing user information with form validation and error handling
- **Delete** users with confirmation to prevent accidental deletions

### Key Highlights

- ✨ **RESTful API Backend** - Express.js server with 5 API endpoints for complete CRUD operations
- ✨ **React Frontend** - Modern React 19 with React Router for seamless client-side navigation
- ✨ **Database Integration** - MySQL relational database with automated queries and connection pooling
- ✨ **Error Handling** - Comprehensive error management on both client and server sides
- ✨ **Responsive Design** - Bootstrap 5 framework for mobile-friendly user interface
- ✨ **Real-time Updates** - Axios HTTP client for instant data synchronization

### Technical Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| **Frontend Framework** | React | 19.2.3 |
| **Backend Framework** | Express.js | 5.2.1 |
| **Database** | MySQL | 8.0+ |
| **Runtime** | Node.js | 18.x+ |
| **HTTP Client** | Axios | 1.13.2 |
| **Routing** | React Router DOM | 7.11.0 |
| **CSS Framework** | Bootstrap | 5.3.8 |
| **Development Tool** | Nodemon | 3.1.11 |
| **Architecture** | REST API | N/A |

---

## ✨ System Features

### 👥 User Management Dashboard

- **View All Users** - Display complete user list in an organized, sortable table
- **Create New User** - Add new users with real-time validation and instant database updates
- **View User Details** - Access individual user information on a dedicated page
- **Edit User Information** - Modify name and email with validation and error handling
- **Delete User Records** - Remove users from the system with confirmation dialogs

### 🔄 API Operations

- **GET /** - Retrieve all users from database
- **POST /user** - Create a new user record
- **GET /read/:id** - Fetch specific user by ID
- **PUT /update/:id** - Update user information
- **DELETE /delete/:id** - Delete user record

---

## 🔑 Key Components

### Frontend Components

#### **Home Component** (Home.jsx)
Displays all users in a Bootstrap table with action buttons for managing user records

| Attribute | Details |
|-----------|---------|
| **Purpose** | List all users with CRUD action buttons |
| **API Endpoint** | GET / |
| **State Variables** | `data` (user array) |
| **Key Features** | Search/filter, action buttons, link to create page |

#### **Create Component** (Create.jsx)
Form interface for adding new users to the database

| Attribute | Details |
|-----------|---------|
| **Purpose** | Create new user records |
| **API Endpoint** | POST /user |
| **Form Fields** | Name, Email |
| **Validation** | Both fields required, email format validation |

#### **Read Component** (Read.jsx)
Displays individual user details with edit and delete options

| Attribute | Details |
|-----------|---------|
| **Purpose** | View single user information |
| **API Endpoint** | GET /read/:id |
| **Data Display** | ID, Name, Email in detail view |
| **Actions** | Navigate to edit or delete |

#### **Update Component** (Update.jsx)
Form for editing existing user information with pre-filled values

| Attribute | Details |
|-----------|---------|
| **Purpose** | Modify user records |
| **API Endpoint** | PUT /update/:id |
| **Form Fields** | Name, Email (pre-populated) |
| **Features** | Form validation, error messages |

#### **Delete Component** (Delete.jsx)
Confirmation interface for removing user records from the system

| Attribute | Details |
|-----------|---------|
| **Purpose** | Delete user records with confirmation |
| **API Endpoint** | DELETE /delete/:id |
| **Safety Features** | Confirmation prompt before deletion |
| **Feedback** | Success/error messages |

### Backend Routes

#### **GET /** - Fetch All Users
Retrieves complete list of all users from the database
```javascript
Response: [{ Id, Name, Email }, ...]
Status: 200 (success) | 500 (error)
```

#### **POST /user** - Create User
Creates a new user record with name and email validation
```javascript
Request: { name, email }
Response: { message, userId }
Status: 201 (created) | 400 (validation) | 500 (error)
```

#### **GET /read/:id** - Get User by ID
Retrieves specific user details by their ID
```javascript
Parameter: id
Response: [{ Id, Name, Email }]
Status: 200 (success) | 500 (error)
```

#### **PUT /update/:id** - Update User
Updates user information with validation
```javascript
Parameter: id
Request: { name, email }
Response: { message }
Status: 200 (success) | 400 (validation) | 500 (error)
```

#### **DELETE /delete/:id** - Delete User
Removes a user record from the database
```javascript
Parameter: id
Response: { message }
Status: 200 (success) | 500 (error)
```

---

## 🏗️ System Architecture

### Application Flow

```mermaid
graph TD
    A[React Frontend] -->|HTTP Requests| B[Express.js Server]
    B -->|Process & Validate| C[Request Handler]
    C -->|SQL Queries| D[MySQL Database]
    D -->|Query Results| C
    C -->|JSON Response| B
    B -->|JSON Data| A
    A -->|Display/Update UI| E[User Interface]
```

### CRUD Operation Flow

```mermaid
flowchart LR
    A[User Action] --> B{Operation Type}
    B -->|Create| C[Form Submit]
    B -->|Read| D[Fetch Data]
    B -->|Update| E[Edit Form]
    B -->|Delete| F[Confirmation]
    C --> G[POST /user]
    D --> H[GET /]
    E --> I[PUT /update/:id]
    F --> J[DELETE /delete/:id]
    G --> K[Database]
    H --> K
    I --> K
    J --> K
    K --> L[Return Response]
    L --> M[Update Frontend]
```

### Component Architecture

```mermaid
graph TD
    A["App.js<br/>Main Component"] --> B["Router Setup"]
    B --> C["Home<br/>User List"]
    B --> D["Create<br/>New User"]
    B --> E["Read<br/>User Details"]
    B --> F["Update<br/>Edit User"]
    B --> G["Delete<br/>Remove User"]
    C --> H["API Calls<br/>Axios"]
    D --> H
    E --> H
    F --> H
    G --> H
    H --> I["Express Server<br/>Port 8081"]
    I --> J["MySQL Database<br/>Port 3306"]
```

---

## 📥 Installation Guide

### Prerequisites

- **Node.js**: Version 18.x or higher ([Download](https://nodejs.org/))
- **npm**: Version 9.x or higher (comes with Node.js)
- **MySQL Server**: Version 8.0 or higher ([Download](https://dev.mysql.com/downloads/mysql/))
- **Git**: For cloning the repository ([Download](https://git-scm.com/))

### Step 1: Clone the Repository

```bash
# Clone the repository
git clone https://github.com/yourusername/mern-user-management.git

# Navigate to project directory
cd mern-user-management
```

### Step 2: Database Configuration

#### Create MySQL Database and Table

```sql
-- Create database
CREATE DATABASE mern_mysql;

-- Use the database
USE mern_mysql;

-- Create user table
CREATE TABLE user (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(255) NOT NULL,
    Email VARCHAR(255) NOT NULL
);

-- Insert sample data (optional)
INSERT INTO user (Name, Email) VALUES
('John Doe', 'john@example.com'),
('Jane Smith', 'jane@example.com'),
('Bob Johnson', 'bob@example.com');
```

**Database Connection Details:**
```
Host: localhost
Port: 3306
User: root
Password: (leave empty or your password)
Database: mern_mysql
Table: user
```

### Step 3: Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install express cors mysql nodemon

# Start the server
npm start
```

**Expected Output:**
```
Server is running on port 8081
```

✅ **Server Status:** Running on `http://localhost:8081`

### Step 4: Frontend Setup

```bash
# Navigate to frontend directory (from root)
cd frontend

# Install dependencies
npm install react react-dom react-router react-router-dom axios bootstrap react-scripts web-vitals @testing-library/react @testing-library/dom @testing-library/jest-dom @testing-library/user-event

# Start the application
npm start
```

✅ **Application Status:** Running on `http://localhost:3000`

### Step 5: Verification

Once both servers are running, you should be able to:

1. ✅ View the application in browser at `http://localhost:3000`
2. ✅ See the user list from the database
3. ✅ Create, read, update, and delete users
4. ✅ See success/error messages for operations

### ⚠️ CRITICAL WARNING

**BOTH the Frontend AND Server must be running simultaneously!**

You MUST run TWO separate terminals:

**Terminal 1 (Backend):**
```bash
cd server
npm start
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm start
```

> If you only run the frontend without the backend server, the application will fail to fetch user data and display connection errors.

### Complete One-Time Setup Commands

**Backend:**
```bash
cd server
npm install express cors mysql nodemon
npm start
```

**Frontend (separate terminal):**
```bash
cd frontend
npm install react react-dom react-router react-router-dom axios bootstrap react-scripts web-vitals @testing-library/react @testing-library/dom @testing-library/jest-dom @testing-library/user-event
npm start
```

---

## 🗄️ Database Schema

### Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ USER : ""
    USER {
        int Id PK
        string Name
        string Email
    }
```

### User Table

**Table Name:** `user`  
**Purpose:** Stores all user records with name and email information

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `Id` | INT | PRIMARY KEY, AUTO_INCREMENT | Unique user identifier (auto-increments starting from 1) |
| `Name` | VARCHAR(255) | NOT NULL | User's full name (required, maximum 255 characters) |
| `Email` | VARCHAR(255) | NOT NULL | User's email address (required, maximum 255 characters) |

### Sample Data

```sql
INSERT INTO user (Name, Email) VALUES
('John Doe', 'john@example.com'),
('Jane Smith', 'jane@example.com'),
('Bob Johnson', 'bob@example.com');
```

**Result:**

| Id | Name | Email |
|----|------|-------|
| 1 | John Doe | john@example.com |
| 2 | Jane Smith | jane@example.com |
| 3 | Bob Johnson | bob@example.com |

### Database Constraints

- **Primary Key**: `Id` ensures each user has a unique identifier
- **AUTO_INCREMENT**: `Id` automatically increases for each new record
- **NOT NULL**: Both `Name` and `Email` fields are required for every user
- **Data Type**: Email supports up to 255 characters for maximum compatibility

---

## 📚 API Documentation

For comprehensive API documentation including:
- Detailed endpoint specifications
- Request/response formats
- HTTP status codes
- Error handling
- Complete implementation examples

**👉 [See Full API Documentation](./DOCUMENTATION.md#backend-expressjs-server)**

### Quick Reference

| Method | Endpoint | Purpose | Response |
|--------|----------|---------|----------|
| `GET` | `/` | Get all users | `[{ Id, Name, Email }]` |
| `POST` | `/user` | Create user | `{ message, userId }` |
| `GET` | `/read/:id` | Get user by ID | `[{ Id, Name, Email }]` |
| `PUT` | `/update/:id` | Update user | `{ message }` |
| `DELETE` | `/delete/:id` | Delete user | `{ message }` |

### API Base URL

```
http://localhost:8081
```

---

## 🎥 Video Tutorial

Follow along with this comprehensive tutorial that covers the entire MERN stack setup:

<div align="center">

[![MERN Stack Tutorial](https://img.youtube.com/vi/y5NvOade3sk/maxresdefault.jpg)](https://www.youtube.com/embed/y5NvOade3sk)

**[Watch Full Tutorial on YouTube](https://www.youtube.com/watch?v=y5NvOade3sk)**

</div>

### What the Tutorial Covers

- ✅ Complete MERN stack setup from scratch
- ✅ MySQL database configuration and table creation
- ✅ Express.js server setup with all CRUD endpoints
- ✅ React frontend development with routing
- ✅ API integration using Axios
- ✅ Bootstrap styling and responsive design
- ✅ Deployment and best practices

---

## 🔧 Troubleshooting

### Common Issues

| Issue | Symptoms | Solution |
|-------|----------|----------|
| **Server not starting** | Port 8081 already in use | 1. Kill process on port 8081<br>2. Use different port in server.js<br>3. Check firewall settings |
| **Database connection failed** | "Connection refused" error | 1. Verify MySQL server is running<br>2. Check database credentials in server.js<br>3. Confirm database `mern_mysql` exists |
| **Frontend can't reach API** | Blank page or 404 errors | 1. Ensure backend server is running on port 8081<br>2. Check CORS configuration in server.js<br>3. Verify API base URL in Axios calls |
| **Port 3000 already in use** | Cannot start frontend | 1. Kill process using port 3000<br>2. Set custom port: `PORT=3001 npm start`<br>3. Check system resources |
| **npm install fails** | Dependency resolution errors | 1. Clear npm cache: `npm cache clean --force`<br>2. Delete `node_modules` and `package-lock.json`<br>3. Run `npm install` again |

### Database Errors

#### Error: "Access denied for user 'root'@'localhost'"

```
Solution:
1. Verify MySQL is running: mysqld --version
2. Check credentials in server.js (line 10-15)
3. Reset MySQL password if forgotten
4. Ensure root user exists in MySQL
```

#### Error: "Table 'mern_mysql.users' doesn't exist"

```
Solution:
1. Connect to MySQL: mysql -u root
2. Run: CREATE DATABASE mern_mysql;
3. Run: USE mern_mysql;
4. Create table with provided SQL schema
5. Restart server
```

### Debugging Tips

1. **Check Server Logs** - Terminal window where you ran `npm start`
2. **Browser Developer Tools** - Press F12 to see frontend errors
3. **Network Tab** - Monitor API requests and responses
4. **MySQL Terminal** - Verify database operations directly:
   ```sql
   USE mern_mysql;
   SELECT * FROM user;
   ```

### Still Having Issues?

1. Verify all prerequisites are installed
2. Check that both terminals are running (backend and frontend)
3. Review the [complete documentation](./DOCUMENTATION.md)
4. Check MySQL is running: `mysql -u root -p`
5. Verify port availability: `netstat -an` (Windows) or `lsof -i` (Mac/Linux)

---

## 📝 Development Guidelines

### Project Structure

```
mern-user-management/
├── frontend/                    # React application
│   ├── public/
│   │   ├── index.html
│   │   ├── manifest.json
│   │   └── robots.txt
│   ├── src/
│   │   ├── App.js              # Main component with routing
│   │   ├── App.css             # App styles
│   │   ├── Home.jsx            # User list page
│   │   ├── Create.jsx          # Create user page
│   │   ├── Read.jsx            # View user details
│   │   ├── Update.jsx          # Edit user page
│   │   ├── Delete.jsx          # Delete user page
│   │   ├── index.js            # Entry point
│   │   ├── index.css           # Global styles
│   │   └── reportWebVitals.js
│   ├── package.json
│   └── node_modules/
│
├── server/                      # Express.js backend
│   ├── server.js               # API routes and logic
│   ├── package.json
│   └── node_modules/
│
├── DOCUMENTATION.md            # Full technical documentation
├── README.md                   # This file
└── node_modules/
```

### Naming Conventions

#### Files

```javascript
// Components (PascalCase)
Home.jsx
Create.jsx
UserTable.jsx

// Configuration files (lowercase with hyphens)
package.json
.env.example

// Utilities (camelCase)
apiService.js
helpers.js
```

#### Code Elements

```javascript
// Classes and Components - PascalCase
class UserManager { }
function Home() { }

// Functions and variables - camelCase
function fetchUsers() { }
const userData = { };

// Constants - UPPER_SNAKE_CASE
const API_BASE_URL = 'http://localhost:8081';
const MAX_USERS = 100;
```

### Best Practices

1. **Error Handling**
    ```javascript
    try {
        const response = await axios.get('/');
        setData(response.data);
    } catch (error) {
        console.error('Error fetching users:', error);
        alert('Failed to fetch users. Please check the server.');
    }
    ```

2. **API Calls with Axios**
    ```javascript
    // Always use base URL configuration
    const API_URL = 'http://localhost:8081';
    
    // Add headers when needed
    axios.get(`${API_URL}/read/${id}`, {
        headers: { 'Content-Type': 'application/json' }
    });
    ```

3. **Component Organization**
    ```javascript
    // Order: Imports → Component → Export
    import React, { useState, useEffect } from 'react';
    import axios from 'axios';
    
    function Home() {
        // State
        // Effects
        // Handlers
        // JSX
    }
    
    export default Home;
    ```

### Git Workflow

**Branch Naming:**
```
feature/user-authentication
bugfix/api-connection-error
hotfix/critical-database-issue
docs/update-readme
```

**Commit Messages:**
```
feat: Add user authentication module
fix: Resolve database connection timeout
docs: Update installation guide
style: Format code according to style guide
refactor: Simplify user service logic
test: Add unit tests for API endpoints
```

### Code Quality

- Use consistent indentation (2 or 4 spaces)
- Add comments for complex logic
- Keep functions small and focused
- Validate user input on both frontend and backend
- Handle errors gracefully with user-friendly messages

---

## 🚀 Future Enhancements

### Planned Features

1. **User Authentication** - Login/logout functionality with JWT tokens
2. **Search & Filter** - Advanced user search with name and email filters
3. **Pagination** - Handle large user lists with page navigation
4. **User Roles** - Admin and regular user permissions
5. **Email Verification** - Email confirmation for new registrations
6. **Export to CSV** - Download user data as CSV file
7. **Dark Mode** - Theme switching for user preference
8. **Real-time Notifications** - Toast notifications for user actions

### Known Limitations

- No user authentication system (public access to all operations)
- Single database table (no relationships or normalization)
- No pagination for large datasets
- Basic error handling without detailed logging
- No input sanitization against SQL injection (use parameterized queries in production)
- Limited to CRUD operations only

---

## 🔐 Security Considerations

### Current Implementation

- ✅ CORS enabled for frontend-backend communication
- ✅ Parameterized SQL queries to prevent injection
- ✅ Input validation on frontend and backend
- ✅ Error messages don't expose sensitive information
- ✅ Nodemon for development (disabled in production)

### Recommended Improvements

```javascript
// 1. Add authentication middleware
app.use(authenticateUser);

// 2. Implement rate limiting
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

// 3. Add input sanitization
const sanitizedInput = sanitize(userInput);

// 4. Use HTTPS in production
// 5. Implement API key or OAuth authentication
// 6. Add request logging and monitoring
// 7. Set up environment variables for sensitive data
```

---

## 📦 Dependencies

### Backend Dependencies

```json
{
  "cors": "^2.8.5",
  "express": "^5.2.1",
  "mysql": "^2.18.1",
  "nodemon": "^3.1.11"
}
```

### Frontend Dependencies

```json
{
  "react": "^19.2.3",
  "react-dom": "^19.2.3",
  "react-router": "^7.11.0",
  "react-router-dom": "^7.11.0",
  "axios": "^1.13.2",
  "bootstrap": "^5.3.8",
  "react-scripts": "5.0.1",
  "web-vitals": "^2.1.4",
  "@testing-library/react": "^16.3.1",
  "@testing-library/dom": "^10.4.1",
  "@testing-library/jest-dom": "^6.9.1",
  "@testing-library/user-event": "^13.5.0"
}
```

### What Each Dependency Does

| Package | Purpose | Backend | Frontend |
|---------|---------|---------|----------|
| **express** | Web framework | ✅ | - |
| **cors** | Cross-origin requests | ✅ | - |
| **mysql** | Database driver | ✅ | - |
| **nodemon** | Auto-restart on changes | ✅ | - |
| **react** | UI library | - | ✅ |
| **react-router-dom** | Client-side routing | - | ✅ |
| **axios** | HTTP client | - | ✅ |
| **bootstrap** | CSS framework | - | ✅ |
| **react-scripts** | Build tools | - | ✅ |

---

## 📄 License

This project is developed for **educational purposes** as part of learning the MERN stack.

**License Type:** MIT (Open Source)

```
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, and sublicense.
```

---

## 👥 Contributors

**Developed by:** Your Name(s)  
**Project Type:** Educational - MERN Stack Experimentation  
**Year:** 2026  
**Platform:** Full-Stack Web Application  

---

## 🙏 Acknowledgments

- 🎥 **Tutorial Credit:** [YouTube Tutorial by Shahar Yaar](https://www.youtube.com/watch?v=y5NvOade3sk)
- 📚 **Documentation:** Comprehensive guide included in DOCUMENTATION.md
- 🛠️ **Technologies:** React, Express.js, Node.js, MySQL communities
- 💡 **Inspiration:** Modern web application development practices

### Resources Used

- [React Official Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com/)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [Bootstrap Documentation](https://getbootstrap.com/docs/)
- [Axios Documentation](https://axios-http.com/docs/)

---

<div align="center">

### 🎉 Thanks for exploring this MERN application!

Made with ❤️ by a developer learning the MERN stack

[⬆ Back to Top](#-mern-user-management-system)

</div>
