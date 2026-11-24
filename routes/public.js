
const express = require('express');
const router = express.Router();


router.get('/', (req, res) => {
    res.render('home');
});

router.get('/about', (req, res) => {
    res.render('about');
});

router.get('/features', (req, res) => {
    res.render('features');
});

router.get('/items/:id', (req, res) => {
    res.render('item-detail', {
        itemId: req.params.id
    });
});

router.get('/contact', (req, res) => {
    res.render('contact');
});

router.get('/layout-demo', (req, res) => {
    res.render('layout-demo');
});

module.exports = router;
