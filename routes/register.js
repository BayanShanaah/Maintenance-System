const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/user');
const router = express.Router();

const NAME_MIN = 2, NAME_MAX = 50, EMAIL_MAX = 254, PASSWORD_MIN = 8, PASSWORD_MAX = 72;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
const asText = (value) => typeof value === 'string' ? value : '';

function renderRegister(res, { 
  status = 200, 
  values = {}, 
  errors = {}, 
  registered = false 
  } = {}) {
  return res.status(status).render('register', {
    title: 'Register', 
    currentPage: 'register',
    values: { 
      name: values.name || '', 
      email: values.email || '' 
    }, errors, registered
  });
}
function validate({ name, email, password, confirmPassword }) {
  const errors = {};

  if (!name) 
    errors.name = 'Enter your full name.';
  else if (name.length < NAME_MIN || name.length > NAME_MAX) 
    errors.name = `Full name must be ${NAME_MIN} to ${NAME_MAX} characters.`;

  if (!email) 
    errors.email = 'Enter your email address.';
  else if (email.length > EMAIL_MAX || !EMAIL_PATTERN.test(email)) 
    errors.email = 'Enter a valid email address.';

  if (!password.trim()) 
    errors.password = 'Enter a password.';
  else if (password.length < PASSWORD_MIN || password.length > PASSWORD_MAX) 
    errors.password = `Password must be ${PASSWORD_MIN} to ${PASSWORD_MAX} characters.`;

  if (!confirmPassword) 
    errors.confirmPassword = 'Enter your password again.';
  else if (confirmPassword !== password) 
    errors.confirmPassword = 'Passwords do not match.';

  return errors;
}

router.get('/register', (req, res) => {
  if (req.session.user) 
    return res.redirect('/dashboard');

  renderRegister(res, { 
    registered: req.query.success === '1' });
});

router.post('/register', async (req, res) => {

  if (req.session.user) 
    return res.redirect('/dashboard');

  const form = {
    name: asText(req.body.name).trim(),
    email: asText(req.body.email).trim().toLowerCase(),
    password: asText(req.body.password),
    confirmPassword: asText(req.body.confirmPassword)
  };

  const errors = validate(form);

  if (Object.keys(errors).length) 
    return renderRegister(res, { 
    status: 400, values: form, errors 
  }); 

  try {
    const existing = await User.findOne({ email: form.email });
    if (existing) return renderRegister(res, {
      status: 400, values: form,
      errors: { 
        email: 'This email is already registered. Log in or use another email.' 
      }
    });

    const hashedPassword = await bcrypt.hash(form.password, 12);
    await User.create({ 
      name: form.name, 
      email: form.email, 
      password: hashedPassword, 
      role: 'user' 
    }); return res.redirect('/register?success=1');
    
  } catch (error) {
      console.error('Registration error:', error);
      if (error.code === 11000) return renderRegister(res, {
        status: 400, values: form,
        errors: { 
        email: 'This email is already registered. Log in or use another email.' 
        }
      }); 

    return renderRegister(res, { 
      status: 500, 
      values: form, 
      errors: { 
        email: 'Could not create your account. Please try again.' 
      } 
    });
  }
});

module.exports = router;
