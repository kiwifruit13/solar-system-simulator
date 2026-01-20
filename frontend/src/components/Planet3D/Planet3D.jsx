import React, { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Planet3D = ({ planet, radius, position, rotation, orbitData, renderMode }) => {
  const meshRef = useRef();
  
  // 轨道计算（基于开普勒定律）
  const calculatePosition = (time) => {
    if (!orbitData) return { x: position[0], y: position[1], z: position[2] };
    
    const { a, e, i, omega, w, M0, period } = orbitData;
    const M = M0 + (2 * Math.PI * time) / period; // 平近点角
    let E = M; // 偏近点角初始值
    for (let j = 0; j < 10; j++) {
      E = M + e * Math.sin(E);
    }
    const v = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2)); // 真近点角
    const r = a * (1 - e * Math.cos(E)); // 轨道半径
    
    // 三维坐标转换
    const x = r * (Math.cos(omega) * Math.cos(v + w) - Math.sin(omega) * Math.sin(v + w) * Math.cos(i));
    const y = r * (Math.sin(omega) * Math.cos(v + w) + Math.cos(omega) * Math.sin(v + w) * Math.cos(i));
    const z = r * (Math.sin(v + w) * Math.sin(i));
    
    return { x, y, z };
  };

  useFrame((state, delta) => {
    if (meshRef.current) {
      // 计算行星位置
      const { x, y, z } = calculatePosition(state.clock.elapsedTime);
      meshRef.current.position.set(x, y, z);
      
      // 行星旋转
      meshRef.current.rotation.y += delta * (planet.rotation_speed || 0.1);
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[radius, 32, 32]} />
      <meshStandardMaterial 
        color={planet.color || '#ffffff'}
        metalness={planet.metalness || 0.1}
        roughness={planet.roughness || 0.7}
      />
    </mesh>
  );
};

export default Planet3D;
