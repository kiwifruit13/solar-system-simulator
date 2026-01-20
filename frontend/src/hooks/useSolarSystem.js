import { useState, useEffect } from 'react';
import { getPlanets } from '../services/planetService';

const useSolarSystem = () => {
  const [planets, setPlanets] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPlanets = async () => {
      try {
        setIsLoading(true);
        const data = await getPlanets();
        setPlanets(data);
      } catch (err) {
        setError(err.message);
        console.error('获取行星数据失败:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPlanets();
  }, []);

  return {
    planets,
    isLoading,
    error
  };
};

export default useSolarSystem;
