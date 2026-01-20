const pool = require('../config/db');
const redisClient = require('../config/redis');

const SATELLITE_CACHE_TTL = 3600;

const getSatellitesByPlanetId = async (planetId) => {
  try {
    const cacheKey = `planet:${planetId}:satellites`;
    const cachedData = await redisClient.get(cacheKey);
    if (cachedData) {
      return JSON.parse(cachedData);
    }

    const query = 'SELECT * FROM satellites WHERE planet_id = $1 ORDER BY orbital_radius ASC';
    const result = await pool.query(query, [planetId]);
    
    const satellites = result.rows;
    await redisClient.setEx(cacheKey, SATELLITE_CACHE_TTL, JSON.stringify(satellites));

    return satellites;
  } catch (error) {
    console.error('获取卫星数据失败:', error);
    throw error;
  }
};

const getSatelliteById = async (id) => {
  try {
    const cacheKey = `satellite:${id}`;
    const cachedData = await redisClient.get(cacheKey);
    if (cachedData) {
      return JSON.parse(cachedData);
    }

    const query = 'SELECT * FROM satellites WHERE id = $1';
    const result = await pool.query(query, [id]);
    
    if (result.rows.length === 0) {
      return null;
    }

    const satellite = result.rows[0];
    await redisClient.setEx(cacheKey, SATELLITE_CACHE_TTL, JSON.stringify(satellite));

    return satellite;
  } catch (error) {
    console.error('获取卫星详情失败:', error);
    throw error;
  }
};

module.exports = {
  getSatellitesByPlanetId,
  getSatelliteById
};
