const express = require('express');
const router = express.Router();
const db = require('../db');

// Get a user's skills (offered and wanted)
router.get('/:userId', (req, res) => {
  const { userId } = req.params;
  const sql = `
    SELECT us.user_skill_id, us.user_id, us.skill_id, us.skill_type, us.proficiency_level,
           s.skill_name
    FROM UserSkills us
    JOIN Skills s ON s.skill_id = us.skill_id
    WHERE us.user_id = ?
    ORDER BY us.skill_type, s.skill_name`;
  db.query(sql, [userId], (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    res.json(rows);
  });
});

// Add a skill for a user
router.post('/add', (req, res) => {
  const { user_id, skill_id, skill_type, proficiency_level } = req.body;
  if (!user_id || !skill_id || !skill_type) {
    return res.status(400).json({ error: 'user_id, skill_id, and skill_type are required' });
  }
  const sql = `INSERT INTO UserSkills (user_id, skill_id, skill_type, proficiency_level)
               VALUES (?, ?, ?, ?)`;
  db.query(sql, [user_id, skill_id, skill_type, proficiency_level || 'beginner'], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'User skill added!', id: result.insertId });
  });
});

// Remove a user skill by user_skill_id
router.delete('/:userSkillId', (req, res) => {
  const { userSkillId } = req.params;
  const sql = 'DELETE FROM UserSkills WHERE user_skill_id = ?';
  db.query(sql, [userSkillId], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'User skill removed' });
  });
});

module.exports = router;
