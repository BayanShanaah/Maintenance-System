
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    const theme = req.cookies.theme || 'light';
    res.render('cookie-preference', {
        title: 'Cookie Preferences',
        currentPage: 'preferences',
        theme: theme,
        error: null
    });
});


router.post('/', (req, res) => {
    const theme = req.body.theme;
    if (theme !== 'light' && theme !== 'dark') {
        return res.status(400).render('cookie-preference', {
            title: 'Cookie Preferences',
            currentPage: 'preferences',
            theme: req.cookies.theme || 'light',
            error: 'Please select a valid preference.'
        });
    }

    res.cookie('theme', theme, {
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true
    });

    res.redirect('/preferences');
});

module.exports = router;
