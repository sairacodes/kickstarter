const express = require('express');
const app = express();
const PORT = 3000;

// Middleware for parsing JSON and Form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import Routers
const creatorRouter = require('./routes/creator');
const visitorRouter = require('./routes/visitor');
const investorRouter = require('./routes/investor');

// Apply Routes
app.use('/creator', creatorRouter);   // Entrepreneur routes
app.use('/explore', visitorRouter);   // Discovery routes
app.use('/backer', investorRouter);    // Funding/Investor routes

app.get('/', (req, res) => {
    res.send('Welcome to the Kickstarter Clone API');
});

app.listen(PORT, () => {
    console.log(`Server sprinting on http://localhost:${PORT}`);
});