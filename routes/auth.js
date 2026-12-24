// routes/auth.js
// Member 3: Login, Logout & Session Management

const express = require('express');
const router = express.Router();
const { users } = require('../data/store');

// GET /login : show the login form
router.get('/login', (req, res) => {
  if (req.session.user) {
    return res.redirect('/dashboard');
  }

  res.render('login', {
    title: 'Login',
    currentPage: 'login',
    error: null,
    email: ''
  });
});

// POST /login : check the email and password
router.post('/login', (req, res) => {
  const email = (req.body.email || '').trim().toLowerCase();
  const password = req.body.password || '';

  if (!email || !password) {
    return res.status(400).render('login', {
      title: 'Login',
      currentPage: 'login',
      error: 'Please enter both your email and your password.',
      email: email
    });
  }

  const user = users.find((u) => u.email.toLowerCase() === email);

  if (!user || user.password !== password) {
    return res.status(401).render('login', {
      title: 'Login',
      currentPage: 'login',
      error: 'Invalid email or password.',
      email: email
    });
  }

  req.session.regenerate((err) => {
    if (err) {
      return res.status(500).render('login', {
        title: 'Login',
        currentPage: 'login',
        error: 'Something went wrong. Please try again.',
        email: email
      });
    }

    req.session.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    };

    res.redirect('/dashboard');
  });
});

// Logout : end the session
function logout(req, res) {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.redirect('/login');
  });
}

// The team's navbar has a plain link to /logout (that is a GET request),
// so we accept GET. POST also works (used by the logout button on the dashboard).
router.get('/logout', logout);
router.post('/logout', logout);

module.exports = router;
