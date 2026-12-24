const express = require('express');
const MaintenanceRequest = require('../models/MaintenanceRequest');
const { ensureAuthenticated } = require('../middleware/auth');

const router = express.Router();

router.get('/my-submissions', ensureAuthenticated, async (req, res) => {
  try {
    const reports = await MaintenanceRequest.find({ userId: req.session.user.id })
      .sort({ createdAt: -1 })
      .lean();

    res.render('my-submissions', {
      currentPage: 'my-submissions',
      reports,
      success: req.query.success === '1',
      updated: req.query.updated === '1',
      deleted: req.query.deleted === '1'
    });
    
  } catch (error) {
    console.error('My submissions error:', error);
    res.status(500).send('Could not load your submissions.');
  }
});

module.exports = router;
