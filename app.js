const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const app = express();
const session = require('express-session');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(cookieParser());

app.use((req, res, next) => {
    res.locals.theme = req.cookies.theme || 'light';
    next();
});
app.use(session({
    secret: process.env.SESSION_SECRET || 'dev-only-secret-change-me',
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, maxAge: 1000 * 60 * 60 }
}));

app.use((req, res, next) => {
    res.locals.user = req.session.user || null;
    next();
});

const publicRoutes = require('./routes/public');
const preferenceRoutes = require('./routes/preferences');
const authRoutes = require('./routes/auth');
const registerRoutes = require('./routes/register');
const dashboardPlaceholder = require('./routes/dashboard-placeholder');

app.use('/', publicRoutes);
app.use('/preferences', preferenceRoutes);
app.use('/', authRoutes);
app.use('/', registerRoutes);
app.use('/', dashboardPlaceholder);

app.use((req, res) => {
    res.status(404).render('404' ,  { currentPage: '' });
});

app.use((req, res, next) => {
    res.locals.user = req.session.user || null;
    next();
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
