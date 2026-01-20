import { atom } from 'recoil';

export const simulationState = atom({
  key: 'simulationState',
  default: {
    isPlaying: false,
    speed: 1,
    time: 0
  }
});

export const selectedPlanetState = atom({
  key: 'selectedPlanetState',
  default: null
});
