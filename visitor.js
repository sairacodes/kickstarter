const express = require('express');
const router = express.Router();

// Homepage / Discovery
router.get('/', (req, res) => {
    res.json({ message: "Displaying featured projects" });
});

// Search functionality
router.get('/search', (req, res) => {
    const query = req.query.term;
    res.json({ message: `Searching for projects matching: ${query}` });
});

// View project page (The public pitch)
router.get('/projects/:slug', (req, res) => {
    res.json({ message: `Viewing project: ${req.params.slug}` });
});

// User Registration
router.post('/signup', (req, res) => {
    res.json({ message: "User account created successfully" });
});

module.exports = router;