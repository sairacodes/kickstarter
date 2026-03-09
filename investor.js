const express = require('express');
const router = express.Router();

// Pledge money to a project
router.post('/projects/:slug/pledge', (req, res) => {
    res.json({ message: `Successfully pledged to ${req.params.slug}` });
});

// Update an existing pledge
router.put('/projects/:slug/pledge', (req, res) => {
    res.json({ message: "Pledge amount/reward tier modified" });
});

// Cancel a pledge
router.delete('/projects/:slug/pledge', (req, res) => {
    res.json({ message: "Pledge cancelled. We're sorry to see you go!" });
});

// Engage with the community
router.post('/projects/:slug/comments', (req, res) => {
    res.json({ message: "Comment posted" });
});

// Submit shipping survey
router.post('/projects/:slug/surveys/:id', (req, res) => {
    res.json({ message: "Shipping details received" });
});

module.exports = router;