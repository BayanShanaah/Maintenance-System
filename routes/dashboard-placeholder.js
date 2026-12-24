// routes/dashboard-placeholder.js
// PLACEHOLDER ONLY. Member 4 owns the real /dashboard page and the
// ensureAuthenticated middleware. This file exists so Member 3's login
// redirect can be tested. Delete it when Member 4's code is merged.

const express = require('express');
const router = express.Router();

router.get('/dashboard', (req, res) => {
  if (!req.session.user) {
    return res.redirect('/login');
  }

  res.render('dashboard-placeholder', {
    title: 'Dashboard',
    currentPage: 'dashboard',
    user: req.session.user
  });
});

module.exports = router;
