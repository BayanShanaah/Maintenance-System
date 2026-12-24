const express = require('express');
const MaintenanceRequest = require('../models/MaintenanceRequest');

const router = express.Router();
const statuses = ['Open', 'In Progress', 'Resolved'];
const categories = ['HVAC', 'Plumbing', 'Electrical', 'Security'];
const readText = (value) => typeof value === 'string' ? value.trim() : '';

router.get('/search', async (req, res) => {
  const q = readText(req.query.q);
  const category = readText(req.query.category);
  const status = readText(req.query.status);

  if ((category && !categories.includes(category)) || (status && !statuses.includes(status))) {
    return res.status(400).send('Invalid search filter.');
  }

  const filter = {};
  if (category) filter.category = category;
  if (status) filter.status = status;
  if (q) {
    const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const expression = new RegExp(escaped, 'i');
    filter.$or = [
      { title: expression }, 
      { description: expression },
      { category: expression }, 
      { building: expression }, { room: expression }
    ];
  }

  try {
    const results = await MaintenanceRequest.find(filter)
      .populate('userId', 'name email')
      .sort({ createdAt: -1 })
      .lean();

    res.render('search', { 
      currentPage: 'search', 
      q, 
      category, 
      status, 
      categories, 
      statuses, 
      results 
    });
    
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).send('Could not search maintenance requests.');
  }
});

module.exports = router;
