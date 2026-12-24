const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/user');

const router = express.Router();

router.get('/login', (req, res) => {
  if (req.session.user) return res.redirect('/dashboard');
  res.render('login', { title: 'Login', currentPage: 'login', error: null, email: '' });
});

router.post('/login', async (req, res) => {
  const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const password = typeof req.body.password === 'string' ? req.body.password : '';

  if (!email || !password) {
    return res.status(400).render('login', {
      title: 'Login', currentPage: 'login',
      error: 'Please enter both your email and your password.', email
    });
  }

  try {
    const user = await User.findOne({ email }).select('+password');
    if (user) {
      console.log(
        "Password matches:",
        await bcrypt.compare(password, user.password)
      );
    }

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).render('login', {
        title: 'Login', currentPage: 'login',
        error: 'Invalid email or password.', email
      });
    }

    req.session.regenerate((err) => {

      if (err) {
        console.error('Session regeneration error:', err);
        return res.status(500).render('login', {
          title: 'Login', currentPage: 'login',
          error: 'Could not start your session. Please try again.', email
        });
      }

      req.session.user = {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role
      };

      return res.redirect('/dashboard');
    });

  } catch (error) {
    console.error('Login database error:', error);
    return res.status(500).render('login', {
      title: 'Login', currentPage: 'login',
      error: 'A server error occurred while logging in. Please try again.', email
    });
  }
});

function logout(req, res) {
  req.session.destroy((err) => {
    if (err) {
      console.error('Logout error:', err);
      return res.status(500).send('Could not log out. Please try again.');
    }

    res.clearCookie('connect.sid');
    return res.redirect('/login');
    
  });
}

router.get('/logout', logout);
router.post('/logout', logout);

module.exports = router;
