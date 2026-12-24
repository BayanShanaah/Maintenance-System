// routes/register.js
// Member 2: User Registration & Registration Validation

const express = require('express');
const router = express.Router();
const { users } = require('../data/store');

const NAME_MIN = 2;
const NAME_MAX = 50;
const EMAIL_MAX = 254;
const PASSWORD_MIN = 8;
const PASSWORD_MAX = 72;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

// req.body values can be missing, or arrays/objects in a hand-made request
const asText = (value) => (typeof value === 'string' ? value : '');

function renderRegister(res, { status = 200, values = {}, errors = {}, registered = false } = {}) {
    res.status(status).render('register', {
        title: 'Register',
        currentPage: 'register',
        values: { name: values.name || '', email: values.email || '' }, // never the passwords
        errors,
        registered
    });
}

function validate({ name, email, password, confirmPassword }) {
    const errors = {};

    if (!name) {
        errors.name = 'Enter your full name.';
    } else if (name.length < NAME_MIN || name.length > NAME_MAX) {
        errors.name = `Full name must be ${NAME_MIN} to ${NAME_MAX} characters.`;
    }

    if (!email) {
        errors.email = 'Enter your email address.';
    } else if (email.length > EMAIL_MAX || !EMAIL_PATTERN.test(email)) {
        errors.email = 'Enter a valid email address, like you@example.com.';
    } else if (users.some((user) => user.email.toLowerCase() === email)) {
        errors.email = 'This email is already registered. Log in or use another email.';
    }

    if (!password.trim()) {
        errors.password = 'Enter a password.';
    } else if (password.length < PASSWORD_MIN || password.length > PASSWORD_MAX) {
        errors.password = `Password must be ${PASSWORD_MIN} to ${PASSWORD_MAX} characters.`;
    }

    if (!confirmPassword) {
        errors.confirmPassword = 'Enter your password again.';
    } else if (confirmPassword !== password) {
        errors.confirmPassword = 'Passwords do not match.';
    }

    return errors;
}

// GET /register : show the form
router.get('/register', (req, res) => {
    if (req.session.user) {
        return res.redirect('/dashboard');
    }

    renderRegister(res, { registered: req.query.success === '1' });
});

// POST /register : validate and temporarily store the new user
router.post('/register', (req, res) => {
    if (req.session.user) {
        return res.redirect('/dashboard');
    }

    const body = req.body || {};
    const form = {
        name: asText(body.name).trim(),
        email: asText(body.email).trim().toLowerCase(),
        password: asText(body.password), // not trimmed: Login compares it as typed
        confirmPassword: asText(body.confirmPassword)
    };

    const errors = validate(form);

    if (Object.keys(errors).length > 0) {
        return renderRegister(res, { status: 400, values: form, errors });
    }

    users.push({
        id: users.reduce((max, user) => Math.max(max, user.id), 0) + 1,
        name: form.name,
        email: form.email,
        password: form.password, // plain text only while data is in memory; hash in Phase 3
        role: 'user' // set here, never taken from the form
    });

    // Redirect so that refreshing the page does not submit the form again
    res.redirect('/register?success=1');
});

module.exports = router;