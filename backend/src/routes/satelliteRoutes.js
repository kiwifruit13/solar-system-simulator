const express = require('express');
const router = express.Router();
const satelliteController = require('../controllers/satelliteController');

router.get('/planet/:planetId', satelliteController.getSatellitesByPlanetId);
router.get('/:id', satelliteController.getSatelliteById);

module.exports = router;
