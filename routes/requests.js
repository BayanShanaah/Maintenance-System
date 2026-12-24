const express = require('express');
const mongoose = require('mongoose');
const MaintenanceRequest = require('../models/MaintenanceRequest');
const { ensureAuthenticated } = require('../middleware/auth');

const router = express.Router();
const categories = ['HVAC', 'Plumbing', 'Electrical', 'Security'];
const priorities = ['Low', 'Medium', 'High'];
const readText = (value) => typeof value === 'string' ? value.trim() : '';

function valuesFrom(body = {}) {
  return {
    title: readText(body.title),
    category: readText(body.category),
    building: readText(body.building),
    room: readText(body.room),
    description: readText(body.description),
    priority: readText(body.priority)
  };
}

function validate(values) {
  const errors = {};

  if (values.title.length < 3 || values.title.length > 100) 
    errors.title = 'Title must be between 3 and 100 characters.';

  if (!categories.includes(values.category)) 
    errors.category = 'Choose a valid category.';

  if (!values.building || values.building.length > 100) 
    errors.building = 'Enter a building (100 characters or fewer).';

  if (!values.room || values.room.length > 100) 
    errors.room = 'Enter a room or location (100 characters or fewer).';

  if (values.description.length < 10 || values.description.length > 2000) 
    errors.description = 'Description must be between 10 and 2000 characters.';

  if (!priorities.includes(values.priority)) 
    errors.priority = 'Choose a valid priority.';

  return errors;
}

function renderForm(res, { 
  status = 200, 
  values = {}, 
  errors = {}, 
  editing = false, 
  requestId = '' } = {}) {
    
  return res.status(status).render('submit-request', {
    title: editing ? 'Edit Maintenance Request' : 'Submit Maintenance Request',
    currentPage: 'submit-request',
    categories, priorities, values, errors, editing, requestId
  });
}

router.get('/new', ensureAuthenticated, (req, res) => renderForm(res));


router.post('/', ensureAuthenticated, async (req, res) => {
  const values = valuesFrom(req.body);
  const errors = validate(values);
  if (Object.keys(errors).length) 
    return renderForm(res, { 
      status: 400,
      values, 
      errors 
    });

  try {
    await MaintenanceRequest.create({
      ...values,
      userId: req.session.user.id,
      status: 'Open',
      reportedDate: new Date()
    });

    return res.redirect('/my-submissions?success=1');

  } catch (error) {
    console.error('Create request error:', error);
    return renderForm(res, {
      status: 500, 
      values, 
      errors: { 
        form: 'Could not save your request. Please try again.' 
      } 
    });
  }
});

router.get('/:id/edit', ensureAuthenticated, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.sendStatus(404);

  try {
    const report = await MaintenanceRequest.findOne({ 
      _id: req.params.id, 
      userId: req.session.user.id 
    });

    if (!report) 
      return res.sendStatus(404);

    const values = {
      title: report.title,
      category: report.category, 
      building: report.building,
      room: report.room, 
      description: report.description, 
      priority: report.priority
    };

    return renderForm(res, { 
      values, 
      editing: true, 
      requestId: report._id.toString() 
    });

  } catch (error) {
    console.error('Load request for edit error:', error);
    return res.status(500).send('Could not load this request.');
  }
});

router.post('/:id/edit', ensureAuthenticated, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) 
    return res.sendStatus(404);

  const values = valuesFrom(req.body);
  const errors = validate(values);

  if (Object.keys(errors).length) {
    return renderForm(res, { 
      status: 400, 
      values, 
      errors, 
      editing: true, 
      requestId: req.params.id 
    });
  }

  try {
    const updated = await MaintenanceRequest.findOneAndUpdate(

      { 
        _id: req.params.id, 
        userId: req.session.user.id 
      },

      { $set: values },

      { 
        new: true, 
        runValidators: true 
      }
    );

    if (!updated) 
      return res.sendStatus(404);

    return res.redirect('/my-submissions?updated=1');

  } catch (error) {
    console.error('Update request error:', error);
    return renderForm(res, { 
      status: 500, 
      values, 
      errors: { 
        form: 'Could not update your request.' 
      }, 
        editing: true, 
        requestId: req.params.id 
    });
  }
});

router.post('/:id/delete', ensureAuthenticated, async (req, res) => {

  if (!mongoose.isValidObjectId(req.params.id)) 
    return res.sendStatus(404);

  try {
    const deleted = await MaintenanceRequest.findOneAndDelete({
      _id: req.params.id,
      userId: req.session.user.id
    });

    if (!deleted) 
      return res.sendStatus(404);
    
    return res.redirect('/my-submissions?deleted=1');

  } catch (error) {
    console.error('Delete request error:', error);
    return res.status(500).send('Could not delete this request.');
  }
});

module.exports = router;
