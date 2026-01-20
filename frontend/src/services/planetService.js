import apiClient from './apiClient';

export const getPlanets = async () => {
  return apiClient.get('/planets');
};

export const getPlanetById = async (id) => {
  return apiClient.get(`/planets/${id}`);
};

export const getSatellites = async (planetId) => {
  return apiClient.get(`/planets/${planetId}/satellites`);
};
