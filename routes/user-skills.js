const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all skills for a user, joined with skill names
router.get('/:userId', (req, res) => {
  const { userId } = req.params;
  const sql = `
    SELECT us.user_skill_id, us.user_id, us.skill_id, us.skill_type, s.skill_name
    FROM UserSkills us
    JOIN Skills s ON us.skill_id = s.skill_id
    WHERE us.user_id = ?
    ORDER BY us.skill_type, s.skill_name
  `;
  db.query(sql, [userId], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// Add a skill for a user (offer or want)
router.post('/add', (req, res) => {
  const { user_id, skill_id, skill_type } = req.body;
  if (!user_id || !skill_id || !skill_type) {
    return res.status(400).json({ error: 'user_id, skill_id and skill_type are required' });
  }
  const sql = 'INSERT INTO UserSkills (user_id, skill_id, skill_type) VALUES (?, ?, ?)';
  db.query(sql, [user_id, skill_id, skill_type], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'User skill added!', id: result.insertId });
  });
});

// Remove a user skill
router.delete('/:userSkillId', (req, res) => {
  const { userSkillId } = req.params;
  const sql = 'DELETE FROM UserSkills WHERE user_skill_id = ?';
  db.query(sql, [userSkillId], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'User skill removed!' });
  });
});

module.exports = router;
