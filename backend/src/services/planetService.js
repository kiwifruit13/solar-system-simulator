const pool = require('../config/db');
const redisClient = require('../config/redis');

const PLANET_CACHE_KEY = 'planets:all';
const PLANET_CACHE_TTL = 3600; // 1小时

const getAllPlanets = async () => {
  try {
    // 先尝试从Redis缓存获取
    const cachedData = await redisClient.get(PLANET_CACHE_KEY);
    if (cachedData) {
      return JSON.parse(cachedData);
    }

    // 从数据库获取
    const query = `
      SELECT 
        id,
        name,
        type,
        mass,
        radius,
        temperature,
        orbital_radius,
        orbital_period,
        axial_tilt,
        atmosphere,
        surface_features
      FROM planets
      ORDER BY orbital_radius ASC
    `;
    
    const result = await pool.query(query);
    const planets = result.rows;

    // 缓存到Redis
    await redisClient.setEx(PLANET_CACHE_KEY, PLANET_CACHE_TTL, JSON.stringify(planets));

    return planets;
  } catch (error) {
    console.error('获取行星数据失败:', error);
    throw error;
  }
};

const getPlanetById = async (id) => {
  try {
    const cacheKey = `planet:${id}`;
    const cachedData = await redisClient.get(cacheKey);
    if (cachedData) {
      return JSON.parse(cachedData);
    }

    const query = 'SELECT * FROM planets WHERE id = $1';
    const result = await pool.query(query, [id]);
    
    if (result.rows.length === 0) {
      return null;
    }

    const planet = result.rows[0];
    await redisClient.setEx(cacheKey, PLANET_CACHE_TTL, JSON.stringify(planet));

    return planet;
  } catch (error) {
    console.error('获取行星详情失败:', error);
    throw error;
  }
};

const getPlanetSatellites = async (planetId) => {
  try {
    const cacheKey = `planet:${planetId}:satellites`;
    const cachedData = await redisClient.get(cacheKey);
    if (cachedData) {
      return JSON.parse(cachedData);
    }

    const query = 'SELECT * FROM satellites WHERE planet_id = $1 ORDER BY orbital_radius ASC';
    const result = await pool.query(query, [planetId]);
    
    const satellites = result.rows;
    await redisClient.setEx(cacheKey, PLANET_CACHE_TTL, JSON.stringify(satellites));

    return satellites;
  } catch (error) {
    console.error('获取卫星数据失败:', error);
    throw error;
  }
};

module.exports = {
  getAllPlanets,
  getPlanetById,
  getPlanetSatellites
};
