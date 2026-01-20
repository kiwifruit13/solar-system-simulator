const planetService = require('../services/planetService');

const getAllPlanets = async (req, res, next) => {
  try {
    const planets = await planetService.getAllPlanets();
    res.json(planets);
  } catch (error) {
    next(error);
  }
};

const getPlanetById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const planet = await planetService.getPlanetById(id);
    if (!planet) {
      return res.status(404).json({ error: '行星不存在' });
    }
    res.json(planet);
  } catch (error) {
    next(error);
  }
};

const getPlanetSatellites = async (req, res, next) => {
  try {
    const { id } = req.params;
    const satellites = await planetService.getPlanetSatellites(id);
    res.json(satellites);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllPlanets,
  getPlanetById,
  getPlanetSatellites
};
