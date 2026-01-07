# MERN Application Documentation

Complete documentation of the User Management CRUD application built with MySQL, Express.js, React, and Node.js.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Installation & Setup](#installation--setup)
4. [Project Architecture](#project-architecture)
5. [Backend (Express.js Server)](#backend-expressjs-server)
   - [Project Structure](#backend-project-structure)
   - [Database Configuration](#database-configuration)
   - [API Endpoints](#api-endpoints)
   - [API Methods & Implementation](#api-methods--implementation)
6. [Frontend (React Application)](#frontend-react-application)
   - [Project Structure](#frontend-project-structure)
   - [Pages & Components](#pages--components)
   - [Routing](#routing)
   - [API Integration](#api-integration)
7. [Database Schema](#database-schema)
8. [File Structure Diagrams](#file-structure-diagrams)
9. [Data Flow](#data-flow)
10. [Features & Functionality](#features--functionality)
11. [Changes Made Since Installation](#changes-made-since-installation)

---

## Project Overview

This is a full-stack **CRUD (Create, Read, Update, Delete)** application that manages user data. Users can:
- View all users in a table format
- Create new users with name and email
- Read individual user details
- Update existing user information
- Delete users from the database

The application demonstrates a complete client-server architecture with a relational database backend.

---

## Technology Stack

### Backend
- **Node.js**: JavaScript runtime environment
- **Express.js v5.2.1**: Web framework for building REST APIs
- **MySQL v2.18.1**: Relational database management system
- **CORS v2.8.5**: Middleware for handling cross-origin requests
- **Nodemon v3.1.11**: Development tool for automatic server restart on file changes

### Frontend
- **React v19.2.3**: UI library for building user interfaces
- **React Router DOM v7.11.0**: Client-side routing and navigation
- **Axios v1.13.2**: HTTP client for making API requests
- **Bootstrap v5.3.8**: CSS framework for responsive design
- **React Scripts v5.0.1**: Build and development tools

---

## Installation & Setup

### Prerequisites
- Node.js and npm installed
- MySQL Server installed and running
- Database named `mern_mysql` created with `user` table

### ⚠️ **CRITICAL WARNING**
**BOTH the Frontend AND Server must be running simultaneously for the application to work!**

You MUST run TWO separate terminals:
1. **Terminal 1** (Backend): `cd server && npm start` → Runs on `http://localhost:8081`
2. **Terminal 2** (Frontend): `cd frontend && npm start` → Runs on `http://localhost:3000`

If you only run the frontend without the backend server, the application will fail to fetch user data and display errors.

---

### Backend Setup

#### Step 1: Navigate to Server Directory
```bash
cd server
```

#### Step 2: Install Dependencies
```bash
npm install
```

**Backend Dependencies Installed:**
```json
{
  "cors": "^2.8.5",
  "express": "^5.2.1",
  "mysql": "^2.18.1",
  "nodemon": "^3.1.11"
}
```

**Install Command (Copy-Paste Ready):**
```bash
npm install express cors mysql nodemon
```

#### Step 3: Start the Server
```bash
npm start
```

**What this does:**
- Runs `nodemon server.js` (auto-restarts on file changes)
- Server listens on `http://localhost:8081`
- Connects to MySQL database `mern_mysql`

**Backend package.json**:
```json
{
  "name": "server",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "type": "module",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "start": "nodemon server.js"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "dependencies": {
    "cors": "^2.8.5",
    "express": "^5.2.1",
    "mysql": "^2.18.1",
    "nodemon": "^3.1.11"
  }
}
```

---

### Frontend Setup

#### Step 1: Navigate to Frontend Directory
```bash
cd frontend
```

#### Step 2: Install Dependencies
```bash
npm install
```

**Frontend Dependencies Installed:**
```json
{
  "@testing-library/dom": "^10.4.1",
  "@testing-library/jest-dom": "^6.9.1",
  "@testing-library/react": "^16.3.1",
  "@testing-library/user-event": "^13.5.0",
  "axios": "^1.13.2",
  "bootstrap": "^5.3.8",
  "react": "^19.2.3",
  "react-dom": "^19.2.3",
  "react-router": "^7.11.0",
  "react-router-dom": "^7.11.0",
  "react-scripts": "5.0.1",
  "web-vitals": "^2.1.4"
}
```

**Install Command (Copy-Paste Ready):**
```bash
npm install react react-dom react-router react-router-dom axios bootstrap react-scripts web-vitals @testing-library/react @testing-library/dom @testing-library/jest-dom @testing-library/user-event
```

#### Step 3: Start the Application
```bash
npm start
```

**What this does:**
- Runs `react-scripts start` (development server)
- Application opens on `http://localhost:3000`
- Hot-reload enabled (changes auto-refresh the browser)

**Frontend package.json**:
```json
{
  "name": "frontend",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "@testing-library/dom": "^10.4.1",
    "@testing-library/jest-dom": "^6.9.1",
    "@testing-library/react": "^16.3.1",
    "@testing-library/user-event": "^13.5.0",
    "axios": "^1.13.2",
    "bootstrap": "^5.3.8",
    "react": "^19.2.3",
    "react-dom": "^19.2.3",
    "react-router": "^7.11.0",
    "react-router-dom": "^7.11.0",
    "react-scripts": "5.0.1",
    "web-vitals": "^2.1.4"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "eslintConfig": {
    "extends": [
      "react-app",
      "react-app/jest"
    ]
  },
  "browserslist": {
    "production": [
      ">0.2%",
      "not dead",
      "not op_mini all"
    ],
    "development": [
      "last 1 chrome version",
      "last 1 firefox version",
      "last 1 safari version"
    ]
  }
}
```

---

### Complete Setup Guide (One-Time)

**Terminal 1 - Backend Setup:**
```bash
cd server
npm install express cors mysql nodemon
npm start
```
✅ Server running on `http://localhost:8081`

**Terminal 2 - Frontend Setup:**
```bash
cd frontend
npm install react react-dom react-router react-router-dom axios bootstrap react-scripts web-vitals @testing-library/react @testing-library/dom @testing-library/jest-dom @testing-library/user-event
npm start
```
✅ Application running on `http://localhost:3000`

---

### MySQL Database Setup

Create the database and table:

```sql
CREATE DATABASE mern_mysql;
USE mern_mysql;

CREATE TABLE user (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(255) NOT NULL,
    Email VARCHAR(255) NOT NULL
);
```

**Sample Data:**
```sql
INSERT INTO user (Name, Email) VALUES
('John Doe', 'john@example.com'),
('Jane Smith', 'jane@example.com'),
('Bob Johnson', 'bob@example.com');
```

---

## Project Architecture

```
MERN Application
├── Frontend (React)
│   └── Communicates via HTTP REST API
├── Backend (Express.js)
│   └── Processes requests and queries database
└── Database (MySQL)
    └── Stores user data persistently
```

---

## Backend (Express.js Server)

### Backend Project Structure

```
server/
├── server.js           # Main server file with all API endpoints
├── package.json        # Dependencies and scripts
└── node_modules/       # Installed packages
```

### Database Configuration

**File**: [server/server.js](server/server.js#L10-L15)

```javascript
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'mern_mysql'
});
```

**Connection Details:**
- Host: `localhost`
- User: `root`
- Password: Empty (no password)
- Database: `mern_mysql`

### API Endpoints

**⚠️ Note on Table Name**: The current code uses `users` table name in the SQL queries, but the recommended table name is `user` (singular). Both can be used interchangeably - just ensure consistency with your MySQL table.

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Fetch all users |
| `POST` | `/user` | Create a new user |
| `GET` | `/read/:id` | Fetch a specific user by ID |
| `PUT` | `/update/:id` | Update a user's information |
| `DELETE` | `/delete/:id` | Delete a user |

### API Methods & Implementation

#### 1. **GET / - Fetch All Users**

**Route**: [server/server.js](server/server.js#L18-L26)

**Functionality**: Retrieves all users from the `users` table

```javascript
app.get('/', (req, res) => {
    const sqlQuery = 'SELECT * FROM users';
    db.query(sqlQuery, (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Database query failed' });
        }
        return res.json(results);
    });
});
```

**Response Format**:
```json
[
  { "Id": 1, "Name": "John Doe", "Email": "john@example.com" },
  { "Id": 2, "Name": "Jane Smith", "Email": "jane@example.com" }
]
```

**HTTP Status Codes**:
- `200 OK`: Successfully retrieved users
- `500 Internal Server Error`: Database query failed

---

#### 2. **POST /user - Create New User**

**Route**: [server/server.js](server/server.js#L42-L61)

**Functionality**: Inserts a new user into the database

```javascript
app.post('/user', (req, res) => {
    console.log('POST /user body:', req.body);
    const name = req.body.name ?? req.body.Name;
    const email = req.body.email ?? req.body.Email;
    
    if (!name || !email) {
        return res.status(400).json({ error: 'Name and Email are required' });
    }

    const sqlQuery = 'INSERT INTO users (Name, Email) VALUES (?, ?)';
    const values = [name, email];

    db.query(sqlQuery, values, (err, results) => {
        if (err) {
            console.error('DB insert error:', err);
            return res.status(500).json({ error: 'Failed to create user', details: err.message });
        }
        return res.status(201).json({ message: 'User created successfully', userId: results.insertId });
    });
});
```

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Response Format**:
```json
{
  "message": "User created successfully",
  "userId": 3
}
```

**HTTP Status Codes**:
- `201 Created`: User successfully created
- `400 Bad Request`: Missing name or email
- `500 Internal Server Error`: Database insertion failed

**Validation**: Both `name` and `email` are required; supports case-insensitive field names

---

#### 3. **GET /read/:id - Fetch User by ID**

**Route**: [server/server.js](server/server.js#L63-L73)

**Functionality**: Retrieves a specific user by their ID

```javascript
app.get('/read/:id', (req, res) => {
    const sqlQuery = 'SELECT * FROM users where ID = ?';
    const id = req.params.id;
    
    db.query(sqlQuery,[id], (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Database query failed' });
        }
        return res.json(results);
    });
});
```

**URL Parameters**:
- `id` (required): User ID to fetch

**Response Format**:
```json
[
  { "Id": 1, "Name": "John Doe", "Email": "john@example.com" }
]
```

**HTTP Status Codes**:
- `200 OK`: User found and returned
- `500 Internal Server Error`: Database query failed

**Note**: Returns an array; frontend extracts the first element

---

#### 4. **PUT /update/:id - Update User Information**

**Route**: [server/server.js](server/server.js#L75-L87)

**Functionality**: Updates an existing user's name and email

```javascript
app.put('/update/:id', (req, res) => {
    const { id } = req.params;
    const name = req.body.name ?? req.body.Name;
    const email = req.body.email ?? req.body.Email;
    
    if (!name || !email) {
        return res.status(400).json({ error: 'Name and Email are required' });
    }
    
    const sqlQuery = 'UPDATE users SET Name = ?, Email = ? WHERE Id = ?';
    db.query(sqlQuery, [name, email, id], (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to update user', details: err.message });
        }
        return res.json({ message: 'User updated successfully' });
    });
});
```

**URL Parameters**:
- `id` (required): User ID to update

**Request Body**:
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com"
}
```

**Response Format**:
```json
{
  "message": "User updated successfully"
}
```

**HTTP Status Codes**:
- `200 OK`: User successfully updated
- `400 Bad Request`: Missing name or email
- `500 Internal Server Error`: Database update failed

---

#### 5. **DELETE /delete/:id - Delete User**

**Route**: [server/server.js](server/server.js#L89-100)

**Functionality**: Removes a user from the database

```javascript
app.delete('/delete/:id', (req, res) => {
    const { id } = req.params;
    const sqlQuery = 'DELETE FROM users WHERE Id = ?';
    
    db.query(sqlQuery, [id], (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to delete user', details: err.message });
        }
        return res.json({ message: 'User deleted successfully' });
    });
});
```

**URL Parameters**:
- `id` (required): User ID to delete

**Response Format**:
```json
{
  "message": "User deleted successfully"
}
```

**HTTP Status Codes**:
- `200 OK`: User successfully deleted
- `500 Internal Server Error`: Database deletion failed

---

## Frontend (React Application)

### Frontend Project Structure

```
frontend/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── App.css              # Main application styles
│   ├── App.js               # Main app component with routing
│   ├── App.test.js          # App component tests
│   ├── Create.jsx           # Create user page
│   ├── Delete.jsx           # Delete user page
│   ├── Home.jsx             # Home page (users list)
│   ├── Read.jsx             # View user details page
│   ├── Update.jsx           # Edit user page
│   ├── index.css            # Global styles
│   ├── index.js             # Application entry point
│   ├── reportWebVitals.js   # Performance monitoring
│   └── setupTests.js        # Test configuration
├── package.json             # Dependencies and scripts
└── node_modules/            # Installed packages
```

### Pages & Components

#### **Home Component** [src/Home.jsx](frontend/src/Home.jsx)

**Purpose**: Displays a table of all users with action buttons

**Key Features**:
- Fetches all users from `GET /` API endpoint on component mount
- Displays users in a responsive Bootstrap table
- Each user row has three action buttons: Read, Edit, Delete
- Link to create new user
- Error handling for failed data fetching

**State Variables**:
- `data`: Array of user objects from database

**API Calls**:
- `GET http://localhost:8081/` - Fetch all users

**UI Components**:
- Bootstrap table with striped and bordered styling
- Action button group for each row
- Success button for creating new users

---

#### **Create Component** [src/Create.jsx](frontend/src/Create.jsx)

**Purpose**: Form to create a new user

**Key Features**:
- Form with fields for name and email
- Form validation (ensures both fields are filled)
- Sends POST request with user data
- Redirects to home page after successful creation
- Error handling with user alerts

**State Variables**:
- `values`: Object containing name and email form inputs

**API Calls**:
- `POST http://localhost:8081/user` - Create new user

**Form Fields**:
- Name (text input, required)
- Email (email input, required)

**Navigation**:
- Redirects to `/` on successful submission

---

#### **Read Component** [src/Read.jsx](frontend/src/Read.jsx)

**Purpose**: Display detailed information about a single user

**Key Features**:
- Fetches user data based on ID from URL parameter
- Handles loading state while fetching
- Displays user ID, Name, and Email
- Shows "No User Found" if user doesn't exist
- Back button to return to home page

**State Variables**:
- `user`: Single user object
- `loading`: Boolean indicating data fetch status

**API Calls**:
- `GET http://localhost:8081/read/:id` - Fetch user by ID

**URL Parameters**:
- `:id` - User ID from URL

**Case Handling**: Handles both camelCase and PascalCase field names

---

#### **Update Component** [src/Update.jsx](frontend/src/Update.jsx)

**Purpose**: Form to edit an existing user's information

**Key Features**:
- Fetches current user data on component mount
- Pre-fills form with existing name and email
- Allows editing both fields
- Sends PUT request with updated data
- Redirects to home page after successful update
- Error handling for failed requests

**State Variables**:
- `values`: Object containing name and email inputs

**API Calls**:
- `GET http://localhost:8081/read/:id` - Fetch user data for pre-filling
- `PUT http://localhost:8081/update/:id` - Update user information

**URL Parameters**:
- `:id` - User ID from URL

**Navigation**:
- Redirects to `/` on successful submission
- Back button to return to home

---

#### **Delete Component** [src/Delete.jsx](frontend/src/Delete.jsx)

**Purpose**: Confirmation page before deleting a user

**Key Features**:
- Fetches and displays user information for confirmation
- Shows user name and email before deletion
- Delete button triggers permanent removal
- Cancel button to return to home without deleting
- Loading state while fetching user data

**State Variables**:
- `user`: User object to be deleted

**API Calls**:
- `GET http://localhost:8081/read/:id` - Fetch user for confirmation
- `DELETE http://localhost:8081/delete/:id` - Delete the user

**URL Parameters**:
- `:id` - User ID from URL

**Navigation**:
- Redirects to `/` after successful deletion

---

### Routing

**File**: [src/App.js](frontend/src/App.js)

**Routing Implementation** using React Router v7:

```javascript
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/create" element={<Create />} />
    <Route path="/read/:id" element={<Read />} />
    <Route path="/edit/:id" element={<Update />} />
    <Route path="/delete/:id" element={<Delete />} />
  </Routes>
</BrowserRouter>
```

| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | `Home` | View all users |
| `/create` | `Create` | Create new user form |
| `/read/:id` | `Read` | View user details |
| `/edit/:id` | `Update` | Edit user form |
| `/delete/:id` | `Delete` | Delete confirmation |

### API Integration

All components use **Axios** for HTTP requests:

```javascript
import axios from "axios";

// GET request
axios.get("http://localhost:8081")
  .then(res => setData(res.data))
  .catch(err => console.error("Error:", err));

// POST request
axios.post("http://localhost:8081/user", values)
  .then(res => navigate("/"))
  .catch(err => alert("Error: " + err.message));

// PUT request
axios.put(`http://localhost:8081/update/${id}`, values)
  .then(res => navigate("/"))
  .catch(err => console.error("Error:", err));

// DELETE request
axios.delete(`http://localhost:8081/delete/${id}`)
  .then(res => navigate("/"))
  .catch(err => console.error("Error:", err));
```

**Base URL**: `http://localhost:8081`

**Error Handling**: 
- Try-catch blocks for async operations
- User alerts for critical errors
- Console logging for debugging

---

## Database Schema

### Table: `user`

**Database**: `mern_mysql`

```sql
CREATE TABLE user (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(255) NOT NULL,
    Email VARCHAR(255) NOT NULL
);
```

**Columns**:

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `Id` | INT | PRIMARY KEY, AUTO_INCREMENT | Unique user identifier (auto-increments) |
| `Name` | VARCHAR(255) | NOT NULL | User's full name (required) |
| `Email` | VARCHAR(255) | NOT NULL | User's email address (required) |

**Sample Data**:
```sql
INSERT INTO user (Name, Email) VALUES
('John Doe', 'john@example.com'),
('Jane Smith', 'jane@example.com'),
('Bob Johnson', 'bob@example.com');
```

**Result**:
| Id | Name       | Email              |
|----|------------|--------------------|
| 1  | John Doe   | john@example.com   |
| 2  | Jane Smith | jane@example.com   |
| 3  | Bob Johnson| bob@example.com    |

**Table Creation SQL (Complete)**:
```sql
CREATE DATABASE IF NOT EXISTS mern_mysql;
USE mern_mysql;

CREATE TABLE user (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(255) NOT NULL,
    Email VARCHAR(255) NOT NULL
);
```

---

## File Structure Diagrams

### Complete Project Hierarchy

```mermaid
graph TD
    A["MERN Application<br/>Root Directory"] --> B["Frontend<br/>React Application"]
    A --> C["Server<br/>Express.js Backend"]
    A --> D["Documentation"]
    
    B --> B1["public/"]
    B --> B2["src/"]
    B --> B3["package.json"]
    
    B1 --> B1a["index.html"]
    B1 --> B1b["manifest.json"]
    B1 --> B1c["robots.txt"]
    
    B2 --> B2a["App.js<br/>Routing Setup"]
    B2 --> B2b["Home.jsx<br/>User List Page"]
    B2 --> B2c["Create.jsx<br/>Create User Form"]
    B2 --> B2d["Read.jsx<br/>User Details Page"]
    B2 --> B2e["Update.jsx<br/>Edit User Form"]
    B2 --> B2f["Delete.jsx<br/>Delete Confirmation"]
    B2 --> B2g["index.js<br/>App Entry Point"]
    B2 --> B2h["App.css<br/>Styles"]
    B2 --> B2i["index.css<br/>Global Styles"]
    
    C --> C1["server.js<br/>API Server & Routes"]
    C --> C2["package.json<br/>Dependencies"]
    
    D --> D1["DOCUMENTATION.md<br/>This File"]
```

### Backend Architecture Diagram

```mermaid
graph LR
    Client["React Frontend<br/>Port 3000"]
    
    Express["Express.js Server<br/>Port 8081"]
    
    Middleware["Middleware"]
    Routes["API Routes"]
    
    Database["MySQL Database<br/>mern_mysql"]
    
    Client -->|HTTP Requests| Express
    Express --> Middleware
    Middleware --> Routes
    Routes -->|Queries| Database
    Database -->|Results| Routes
    Routes -->|JSON Response| Express
    Express -->|JSON Response| Client
    
    Middleware1["CORS"]
    Middleware2["JSON Parser"]
    Middleware --> Middleware1
    Middleware --> Middleware2
    
    Route1["GET /"]
    Route2["POST /user"]
    Route3["GET /read/:id"]
    Route4["PUT /update/:id"]
    Route5["DELETE /delete/:id"]
    Routes --> Route1
    Routes --> Route2
    Routes --> Route3
    Routes --> Route4
    Routes --> Route5
```

### Frontend Component Tree

```mermaid
graph TD
    A["App.js<br/>Main Component"]
    
    Router["BrowserRouter"]
    Routes["Routes"]
    
    A --> Router
    Router --> Routes
    
    Routes --> Route1["Route: /"]
    Routes --> Route2["Route: /create"]
    Routes --> Route3["Route: /read/:id"]
    Routes --> Route4["Route: /edit/:id"]
    Routes --> Route5["Route: /delete/:id"]
    
    Route1 --> Home["Home.jsx<br/>List all users"]
    Route2 --> Create["Create.jsx<br/>Create new user"]
    Route3 --> Read["Read.jsx<br/>View user details"]
    Route4 --> Update["Update.jsx<br/>Edit user info"]
    Route5 --> Delete["Delete.jsx<br/>Delete user"]
    
    Home --> UseState1["useState: data"]
    Home --> UseEffect1["useEffect: fetch users"]
    
    Create --> UseState2["useState: values"]
    Create --> Axios1["axios.post /user"]
    
    Read --> UseState3["useState: user, loading"]
    Read --> UseEffect3["useEffect: fetch by id"]
    
    Update --> UseState4["useState: values"]
    Update --> UseEffect4["useEffect: fetch & fill"]
    Update --> Axios2["axios.put /update/:id"]
    
    Delete --> UseState5["useState: user"]
    Delete --> UseEffect5["useEffect: fetch user"]
    Delete --> Axios3["axios.delete /delete/:id"]
```

---

## Data Flow

### User List Display (Home Page)

```mermaid
sequenceDiagram
    participant Browser
    participant React
    participant Axios
    participant Express
    participant MySQL
    
    Browser->>React: Navigate to /
    React->>React: Mount Home component
    React->>React: useEffect triggered
    React->>Axios: GET /
    Axios->>Express: HTTP GET request
    Express->>MySQL: SELECT * FROM users
    MySQL->>Express: User array
    Express->>Axios: JSON response
    Axios->>React: Response data
    React->>React: setState(data)
    React->>Browser: Render user table
```

### Create User Flow

```mermaid
sequenceDiagram
    participant User as User
    participant Browser
    participant React as React
    participant Axios as Axios
    participant Express as Express
    participant MySQL as MySQL
    
    User->>Browser: Fill form & submit
    Browser->>React: handleSubmit event
    React->>React: Validate inputs
    React->>Axios: POST /user with values
    Axios->>Express: HTTP POST request
    Express->>Express: Validate data
    Express->>MySQL: INSERT INTO users
    MySQL->>Express: insertId
    Express->>Axios: Success response
    Axios->>React: Response received
    React->>Browser: Navigate to /
```

### Update User Flow

```mermaid
sequenceDiagram
    participant Browser
    participant React
    participant Axios
    participant Express
    participant MySQL
    
    Browser->>React: Navigate to /edit/:id
    React->>React: Mount Update component
    React->>React: useEffect triggered
    React->>Axios: GET /read/:id
    Axios->>Express: HTTP GET request
    Express->>MySQL: SELECT FROM users WHERE Id
    MySQL->>Express: User data
    Express->>Axios: User data response
    Axios->>React: setValues with user data
    React->>Browser: Pre-fill form
    Browser->>React: User edits & submits
    React->>Axios: PUT /update/:id
    Axios->>Express: HTTP PUT request
    Express->>MySQL: UPDATE users SET...
    MySQL->>Express: Success
    Express->>Axios: Success response
    Axios->>React: Navigate to /
```

---

## Features & Functionality

### ✅ Implemented Features

1. **User Management**
   - Create new users with name and email
   - View all users in tabular format
   - View individual user details
   - Edit existing user information
   - Delete users with confirmation

2. **Data Validation**
   - Name and email required for creation
   - Name and email required for updates
   - Email field type validation on frontend
   - Database NOT NULL constraints

3. **User Interface**
   - Responsive Bootstrap 5 design
   - Mobile-friendly layout
   - Clear action buttons for each operation
   - Confirmation page before deletion
   - Loading states for async operations
   - Error handling and user feedback

4. **API Features**
   - RESTful API design
   - Proper HTTP status codes (201 for creation, 400 for validation, 500 for errors)
   - Parameterized queries to prevent SQL injection
   - CORS enabled for cross-origin requests
   - JSON request/response format

5. **Developer Experience**
   - Hot reload with Nodemon on backend
   - React development server with hot module replacement
   - Axios for simplified HTTP requests
   - React Router for client-side routing
   - Console logging for debugging

---

## Changes Made Since Installation

### Initial Setup Changes

1. **Database Configuration**
   - Connected to MySQL database named `mern_mysql`
   - Uses existing `users` table with Id, Name, Email columns
   - Connection details configured for localhost with root user

2. **Backend Development**
   - Created 5 REST API endpoints for full CRUD operations
   - Implemented error handling and validation
   - Added CORS middleware for frontend communication
   - Added JSON parser middleware
   - Configured Nodemon for development

3. **Frontend Pages Created**

   **Home.jsx**
   - Displays all users in Bootstrap table
   - Fetches data on component mount
   - Links to Create, Read, Edit, Delete pages
   - Responsive design with centered layout

   **Create.jsx**
   - Form with name and email fields
   - Form validation
   - POST request to create user
   - Redirect to home after success

   **Read.jsx**
   - Displays user details
   - Fetches single user by ID
   - Loading state management
   - Case-insensitive field name handling

   **Update.jsx**
   - Pre-fills form with existing user data
   - PUT request to update user
   - Form field binding with handleChange
   - Redirect after successful update

   **Delete.jsx**
   - Confirmation page before deletion
   - Shows user name and email
   - DELETE request to remove user
   - Redirect after successful deletion

4. **Routing Configuration**
   - Set up BrowserRouter in App.js
   - Created 5 routes for all pages
   - Dynamic routes with URL parameters (`:id`)
   - Navigation between pages using Link component

5. **Styling Updates**
   - Bootstrap 5 CSS integrated globally
   - Consistent card-based layouts
   - Responsive table design
   - Button color coding (success, primary, warning, danger)
   - Centered forms and content

6. **Dependencies Installed**
   
   **Backend** (server/package.json):
   - express: ^5.2.1
   - mysql: ^2.18.1
   - cors: ^2.8.5
   - nodemon: ^3.1.11

   **Frontend** (frontend/package.json):
   - react: ^19.2.3
   - react-dom: ^19.2.3
   - react-router-dom: ^7.11.0
   - axios: ^1.13.2
   - bootstrap: ^5.3.8

7. **Configuration Files**
   - package.json in both frontend and server directories
   - Server configured to use ES6 modules (`"type": "module"`)
   - Nodemon script configured for development startup

### Key Improvements Made

1. **Error Handling**
   - Server-side validation for required fields
   - HTTP status codes for different error scenarios
   - Frontend error alerts for failed operations
   - Try-catch and error callbacks for async operations

2. **API Design**
   - Parameterized SQL queries to prevent injection
   - Consistent JSON response format
   - Proper REST HTTP methods (GET, POST, PUT, DELETE)
   - Case-insensitive field handling for flexibility

3. **Frontend UX**
   - Loading states during async operations
   - Confirmation before destructive operations
   - Success/error feedback to users
   - Intuitive navigation between pages
   - Pre-filled forms for editing

4. **Code Organization**
   - Separate components for each page
   - Clear separation of concerns
   - Reusable patterns for API calls
   - Consistent naming conventions

---

## Running the Application

### Start the Backend Server
```bash
cd server
npm install  # First time only
npm start    # Runs on http://localhost:8081
```

### Start the Frontend Application
```bash
cd frontend
npm install  # First time only
npm start    # Runs on http://localhost:3000
```

### Access the Application
- **Home Page**: http://localhost:3000
- **Create User**: http://localhost:3000/create
- **View User**: http://localhost:3000/read/{userId}
- **Edit User**: http://localhost:3000/edit/{userId}
- **Delete User**: http://localhost:3000/delete/{userId}

---

**Documentation Generated**: January 2026
**Application Version**: 1.0.0
**MERN Stack**: MySQL + Express.js + React + Node.js
