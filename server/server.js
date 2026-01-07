import express from 'express';
import mysql from 'mysql';
import cors from 'cors';

const app = express(); // Create Express app
app.use(cors()); // Enable CORS
app.use(express.json()); // Middleware to parse JSON bodies


const db = mysql.createConnection({ // Create MySQL connection
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'mern_mysql'
});

// Connect to database & display table
app.get('/', (req, res) => { // Define root route
    const sqlQuery = 'SELECT * FROM users'; // SQL query to fetch all users
    db.query(sqlQuery, (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Database query failed' }); // Handle query error
        }
        return res.json(results); // Send query results as JSON response
    });
});

/*
const createTable = 
    `CREATE TABLE IF NOT EXISTS users (
        Id INT AUTO_INCREMENT PRIMARY KEY,
        Name VARCHAR(255) NOT NULL,
        Email VARCHAR(255) NOT NULL
    )`;
db.query(createTable, (err) => {
    if (err) console.error('Create table error:', err);
    else console.log('users table ready');
}); 
*/

// Create user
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

// Read user details
app.get('/read/:id', (req, res) => { // Define root route
    const sqlQuery = 'SELECT * FROM users where ID = ?'; // SQL query to fetch all users
    const id = req.params.id;
    db.query(sqlQuery,[id], (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Database query failed' }); // Handle query error
        }
        return res.json(results); // Send query results as JSON response
    });
});

// Update user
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

// Delete user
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

// Run server
app.listen(8081, () => {
    console.log('Server is running on port 8081'); // Log server start
});