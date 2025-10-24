const express = require('express');
const router = express.Router();
const connection = require('../db');

// Add a new match request
router.post('/add', (req, res) => {
    const { user1_id, user2_id, status } = req.body;
    const sql = 'INSERT INTO Matches (user1_id, user2_id, status) VALUES (?, ?, ?)';
    connection.query(sql, [user1_id, user2_id, status || 'pending'], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: 'Match request added!', id: result.insertId });
    });
});

// Get all matches
router.get('/', (req, res) => {
    const sql = 'SELECT * FROM Matches';
    connection.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results);
    });
});

// Get matches for a specific user (user is either user1 or user2)
router.get('/user/:userId', (req, res) => {
    const { userId } = req.params;
    const sql = 'SELECT * FROM Matches WHERE user1_id = ? OR user2_id = ? ORDER BY match_id DESC';
    connection.query(sql, [userId, userId], (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results);
    });
});

// Update match status (accept/reject)
router.put('/:id', (req, res) => {
    const { status } = req.body;
    const { id } = req.params;
    const sql = 'UPDATE Matches SET status = ? WHERE match_id = ?';
    connection.query(sql, [status, id], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: 'Match status updated!' });
    });
});

// Suggested matches based on offers/wants overlap
router.get('/suggestions/:userId', (req, res) => {
    const { userId } = req.params;
    const sql = `
        WITH my_offers AS (
            SELECT skill_id FROM UserSkills WHERE user_id = ? AND skill_type = 'offer'
        ),
        my_wants AS (
            SELECT skill_id FROM UserSkills WHERE user_id = ? AND skill_type = 'want'
        ),
        others AS (
            SELECT u.user_id, u.name, u.city, u.avg_rating FROM Users u WHERE u.user_id <> ?
        ),
        offers_for_me AS (
            SELECT us.user_id, COUNT(*) AS offers_for_me
            FROM UserSkills us
            JOIN my_wants mw ON us.skill_id = mw.skill_id
            WHERE us.skill_type = 'offer'
            GROUP BY us.user_id
        ),
        wants_from_me AS (
            SELECT us.user_id, COUNT(*) AS wants_from_me
            FROM UserSkills us
            JOIN my_offers mo ON us.skill_id = mo.skill_id
            WHERE us.skill_type = 'want'
            GROUP BY us.user_id
        )
        SELECT o.user_id, o.name, o.city, o.avg_rating,
                     COALESCE(ofm.offers_for_me,0) AS offers_for_me,
                     COALESCE(wfm.wants_from_me,0) AS wants_from_me,
                     COALESCE(ofm.offers_for_me,0) + COALESCE(wfm.wants_from_me,0) AS score
        FROM others o
        LEFT JOIN offers_for_me ofm ON o.user_id = ofm.user_id
        LEFT JOIN wants_from_me wfm ON o.user_id = wfm.user_id
        WHERE COALESCE(ofm.offers_for_me,0) + COALESCE(wfm.wants_from_me,0) > 0
        ORDER BY score DESC, o.avg_rating DESC, o.name ASC
        LIMIT 20;
    `;
    connection.query(sql, [userId, userId, userId], (err, rows) => {
        if (err) return res.status(500).json({ error: err });
        res.json(rows);
    });
});

module.exports = router;
