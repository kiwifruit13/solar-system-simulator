-- 创建数据库
CREATE DATABASE IF NOT EXISTS solar_system;

-- 连接到数据库
\c solar_system;

-- 行星表
CREATE TABLE IF NOT EXISTS planets (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    type VARCHAR(20) NOT NULL,
    mass NUMERIC(20,6) NOT NULL,
    radius NUMERIC(10,4) NOT NULL,
    temperature NUMERIC(8,2),
    orbital_radius NUMERIC(15,6) NOT NULL,
    orbital_period NUMERIC(10,4) NOT NULL,
    axial_tilt NUMERIC(8,4),
    atmosphere JSONB,
    surface_features JSONB,
    color VARCHAR(7),
    rotation_speed NUMERIC(8,4),
    metalness NUMERIC(4,3),
    roughness NUMERIC(4,3),
    creation_date TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 卫星表
CREATE TABLE IF NOT EXISTS satellites (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    planet_id INTEGER REFERENCES planets(id) ON DELETE CASCADE,
    radius NUMERIC(10,4) NOT NULL,
    orbital_radius NUMERIC(12,6) NOT NULL,
    orbital_period NUMERIC(10,4) NOT NULL,
    orbital_eccentricity NUMERIC(8,6),
    inclination NUMERIC(8,4),
    surface_features JSONB,
    creation_date TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 行星纹理表
CREATE TABLE IF NOT EXISTS planet_textures (
    id SERIAL PRIMARY KEY,
    planet_id INTEGER REFERENCES planets(id) ON DELETE CASCADE,
    type VARCHAR(20) NOT NULL,
    url VARCHAR(255) NOT NULL,
    resolution INTEGER NOT NULL,
    creation_date TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 创建索引
CREATE INDEX idx_planets_orbital_radius ON planets(orbital_radius);
CREATE INDEX idx_satellites_planet_id ON satellites(planet_id);
CREATE INDEX idx_planet_textures_planet_id ON planet_textures(planet_id);
