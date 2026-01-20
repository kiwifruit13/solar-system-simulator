import React, { Suspense } from 'react';
import { OrbitControls, Stars } from '@react-three/drei';
import Planet3D from '../../components/Planet3D/Planet3D';
import { useSolarSystem } from '../../hooks/useSolarSystem';
import './MainScene.css';

const MainScene = ({ renderMode }) => {
  const { planets, isLoading } = useSolarSystem();

  if (isLoading) {
    return <div className="loading">加载太阳系数据中...</div>;
  }

  return (
    <>
      {/* 环境光照 */}
      <ambientLight intensity={0.1} />
      
      {/* 太阳光源 */}
      <pointLight position={[0, 0, 0]} intensity={2} color="#ffffff" />
      
      {/* 星空背景 */}
      <Stars radius={300} depth={50} count={5000} factor={4} saturation={0} fade />
      
      {/* 太阳 */}
      <mesh>
        <sphereGeometry args={[5, 32, 32]} />
        <meshBasicMaterial color="#ffdd00" />
      </mesh>
      
      {/* 行星 */}
      {planets.map((planet) => (
        <Suspense key={planet.id} fallback={null}>
          <Planet3D
            planet={planet}
            radius={planet.radius}
            position={planet.position}
            rotation={planet.rotation}
            orbitData={planet.orbitData}
            renderMode={renderMode}
          />
        </Suspense>
      ))}
      
      {/* 相机控制 */}
      <OrbitControls 
        enablePan={true} 
        enableZoom={true} 
        enableRotate={true}
        minDistance={10}
        maxDistance={200}
      />
    </>
  );
};

export default MainScene;
