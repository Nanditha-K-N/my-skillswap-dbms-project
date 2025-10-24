const express = require('express');
const router = express.Router();
const connection = require('../db'); // your db.js

// GET all users
router.get('/', (req, res) => {
    connection.query('SELECT * FROM Users', (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results);
    });
});

// POST add new user
router.post('/add', (req, res) => {
    const { name, email, password_hash, bio, city } = req.body;
    const sql = 'INSERT INTO Users (name, email, password_hash, bio, city) VALUES (?, ?, ?, ?, ?)';
    connection.query(sql, [name, email, password_hash, bio, city], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: 'User added!', id: result.insertId });
    });
});

// Simple email/password login (uses Users.password_hash as plain text for demo)
router.post('/login', (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'email and password required' });
    const sql = 'SELECT * FROM Users WHERE email = ? AND password_hash = ?';
    connection.query(sql, [email, password], (err, results) => {
        if (err) return res.status(500).json({ error: err });
        if (results.length === 0) return res.status(401).json({ error: 'Invalid credentials' });
        const user = results[0];
        res.json(user);
    });
});

module.exports = router;
