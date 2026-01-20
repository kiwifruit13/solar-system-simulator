import { useState, useEffect } from 'react';
import { useSetRecoilState, useRecoilValue } from 'recoil';
import { simulationState } from '../recoil/atoms';

const useSimulation = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [time, setTime] = useState(0);
  const setSimulation = useSetRecoilState(simulationState);

  useEffect(() => {
    let animationFrameId;
    
    const animate = () => {
      if (isPlaying) {
        setTime(prev => prev + speed * 0.01);
        animationFrameId = requestAnimationFrame(animate);
      }
    };
    
    if (isPlaying) {
      animationFrameId = requestAnimationFrame(animate);
    }
    
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPlaying, speed]);

  const togglePlay = () => setIsPlaying(prev => !prev);
  const resetSimulation = () => setTime(0);
  
  // 同步到全局状态
  useEffect(() => {
    setSimulation({
      isPlaying,
      speed,
      time
    });
  }, [isPlaying, speed, time, setSimulation]);

  return {
    isPlaying,
    speed,
    time,
    togglePlay,
    setSpeed,
    resetSimulation
  };
};

export default useSimulation;
