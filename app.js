
const express = require('express');
const path = require('path');

const app = express();

// The view engine
app.set('view engine', 'ejs');

// Views directory
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static files (CSS, images)
app.use(express.static(path.join(__dirname, 'public')));

// Import routes
const publicRoutes = require('./routes/public');

// Use routes
app.use('/', publicRoutes);

// Custom 404 page
app.use((req, res) => {
    res.status(404).render('404');
});

// Start the server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
