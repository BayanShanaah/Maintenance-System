// Reusable middleware: only logged-in users may continue
function ensureAuthenticated(req, res, next) {
    if (req.session && req.session.user) {
        return next();
    }
    res.redirect('/login');
}

module.exports = { ensureAuthenticated };
