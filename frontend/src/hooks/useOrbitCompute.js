import { useEffect, useMemo } from 'react';
import * as THREE from 'three';

// 轨道参数类型定义
export const OrbitParamType = new THREE.BufferAttributeType({
  name: 'OrbitParams',
  members: [
    { name: 'a', type: 'f32' },
    { name: 'e', type: 'f32' },
    { name: 'i', type: 'f32' },
    { name: 'omega', type: 'f32' },
    { name: 'w', type: 'f32' },
    { name: 'M0', type: 'f32' },
    { name: 'period', type: 'f32' }
  ]
});

// 位置类型定义
export const PositionType = new THREE.BufferAttributeType({
  name: 'PlanetPosition',
  members: [
    { name: 'x', type: 'f32' },
    { name: 'y', type: 'f32' },
    { name: 'z', type: 'f32' }
  ]
});

/**
 * 使用 WebGPU Compute Shader 并行计算行星轨道
 * @param {Array} planets - 行星数据数组（包含轨道参数）
 * @returns {THREE.BufferAttribute} 行星位置缓冲区属性
 */
export const useOrbitCompute = (planets) => {
  // 创建轨道参数缓冲区
  const orbitParams = useMemo(() => {
    const data = new Float32Array(planets.length * 7); // 7个轨道参数
    planets.forEach((planet, index) => {
      const offset = index * 7;
      data[offset] = planet.orbital_radius; // a
      data[offset + 1] = planet.orbital_eccentricity || 0; // e
      data[offset + 2] = planet.inclination || 0; // i（已转换为弧度）
      data[offset + 3] = planet.ascending_node || 0; // omega（已转换为弧度）
      data[offset + 4] = planet.periapsis_arg || 0; // w（已转换为弧度）
      data[offset + 5] = planet.mean_anomaly || 0; // M0（已转换为弧度）
      data[offset + 6] = planet.orbital_period; // period（天）
    });
    return new THREE.BufferAttribute(data, 7);
  }, [planets]);

  // 创建位置输出缓冲区
  const positions = useMemo(() => {
    return new THREE.BufferAttribute(new Float32Array(planets.length * 3), 3);
  }, [planets.length]);

  // 创建计算着色器
  useEffect(() => {
    let computeShader;
    let computeMaterial;
    let computeMesh;

    // 只有在行星数量大于0且支持WebGPU时才初始化
    if (planets.length > 0 && THREE.WebGPURenderer) {
      try {
        // 加载 WGSL 计算着色器
        fetch('/shaders/orbitCompute.wgsl')
          .then(response => response.text())
          .then(code => {
            // 注意：这部分代码需要等待 Three.js WebGPU 支持完善
            // 目前作为占位符，实际实现可能需要使用原生 WebGPU API
            console.log('WebGPU 计算着色器代码已加载:', code);
          })
          .catch(error => {
            console.error('加载计算着色器失败:', error);
          });
      } catch (error) {
        console.error('计算着色器初始化失败:', error);
      }
    }

    return () => {
      if (computeMesh) computeMesh.dispose();
      if (computeMaterial) computeMaterial.dispose();
      if (computeShader) computeShader.dispose();
    };
  }, [planets, orbitParams, positions]);

  return positions;
};
