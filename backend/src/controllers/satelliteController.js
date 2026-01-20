const satelliteService = require('../services/satelliteService');

const getSatellitesByPlanetId = async (req, res, next) => {
  try {
    const { planetId } = req.params;
    const satellites = await satelliteService.getSatellitesByPlanetId(planetId);
    res.json(satellites);
  } catch (error) {
    next(error);
  }
};

const getSatelliteById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const satellite = await satelliteService.getSatelliteById(id);
    if (!satellite) {
      return res.status(404).json({ error: '卫星不存在' });
    }
    res.json(satellite);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSatellitesByPlanetId,
  getSatelliteById
};
