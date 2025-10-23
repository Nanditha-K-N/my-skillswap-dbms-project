const express = require('express');
const router = express.Router();
const connection = require('../db');

// Get match suggestions for a user based on offer/want overlaps
// A suggests B if: A wants a skill that B offers AND (optionally) B wants a skill that A offers (mutual)
router.get('/suggestions/:userId', (req, res) => {
        const { userId } = req.params;

        // Find users who offer something I want, and optionally rank by mutuality
        const sql = `
            WITH my_wants AS (
                SELECT skill_id FROM UserSkills WHERE user_id = ? AND skill_type = 'want'
            ),
            my_offers AS (
                SELECT skill_id FROM UserSkills WHERE user_id = ? AND skill_type = 'offer'
            ),
            candidates AS (
                SELECT u.user_id, u.name, u.city, u.avg_rating,
                             SUM(CASE WHEN us.skill_type = 'offer' AND us.skill_id IN (SELECT skill_id FROM my_wants) THEN 1 ELSE 0 END) AS offers_for_me,
                             SUM(CASE WHEN us.skill_type = 'want' AND us.skill_id IN (SELECT skill_id FROM my_offers) THEN 1 ELSE 0 END) AS wants_from_me
                FROM Users u
                JOIN UserSkills us ON us.user_id = u.user_id
                WHERE u.user_id <> ?
                GROUP BY u.user_id
            )
            SELECT *,
                         (offers_for_me + wants_from_me) AS score
            FROM candidates
            WHERE offers_for_me > 0
            ORDER BY score DESC, offers_for_me DESC, wants_from_me DESC, avg_rating DESC;`;

        connection.query(sql, [userId, userId, userId], (err, results) => {
                if (err) return res.status(500).json({ error: err });
                res.json(results);
        });
});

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

module.exports = router;
