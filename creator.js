const express = require('express');
const router = express.Router();

// Initialize a new project draft
router.post('/projects/new', (req, res) => {
    res.json({ message: "Draft project created", data: req.body });
});

// View project editor
router.get('/projects/:id/edit', (req, res) => {
    res.json({ message: `Fetching editor for project ${req.params.id}` });
});

// Update project basics
router.put('/projects/:id/modify', (req, res) => {
    res.json({ message: `Project ${req.params.id} updated` });
});

// Manage Rewards
router.post('/projects/:id/rewards', (req, res) => {
    res.json({ message: "New reward tier added" });
});

router.delete('/projects/:id/rewards/:reward_id', (req, res) => {
    res.json({ message: `Reward ${req.params.reward_id} deleted` });
});

// Submit for official review
router.post('/projects/:id/submit', (req, res) => {
    res.json({ message: "Project sent to moderators for review" });
});

module.exports = router;