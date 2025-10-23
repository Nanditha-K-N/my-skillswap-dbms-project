const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(bodyParser.json());

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, 'public')));

// Enable CORS for API calls
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    next();
});

// Import routes
const userRoutes = require('./routes/users');
const skillRoutes = require('./routes/skills');
const matchRoutes = require('./routes/matches');
const feedbackRoutes = require('./routes/feedback');

// Use routes
app.use('/users', userRoutes);
app.use('/skills', skillRoutes);
app.use('/matches', matchRoutes);
app.use('/feedback', feedbackRoutes);

// Test route
app.get('/', (req, res) => {
    res.send('SkillSwap API is running!');
});

// Port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`\n🚀 Server running on port ${PORT}`);
    console.log(`📱 Open in browser: http://localhost:${PORT}`);
    console.log(`\nPress Ctrl+C to stop the server\n`);
});
