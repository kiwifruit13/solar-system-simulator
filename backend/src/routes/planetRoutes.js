const express = require('express');
const router = express.Router();
const planetController = require('../controllers/planetController');

router.get('/', planetController.getAllPlanets);
router.get('/:id', planetController.getPlanetById);
router.get('/:id/satellites', planetController.getPlanetSatellites);

module.exports = router;
