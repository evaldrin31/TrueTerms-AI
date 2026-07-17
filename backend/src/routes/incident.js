const express = require('express');
const router = express.Router();
const { createIncident, dispatchAmbulance } = require('../controllers/incidentController');
const auth = require('../middleware/auth');

// All routes protected – only operators can report incidents
router.post('/', auth, createIncident);
router.post('/:incidentId/dispatch', auth, dispatchAmbulance);

module.exports = router;
