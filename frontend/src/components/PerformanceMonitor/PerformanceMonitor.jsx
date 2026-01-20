import React, { useState, useEffect, useRef } from 'react';
import { Card, Typography } from 'antd';
import { useFrame } from '@react-three/fiber';
import './PerformanceMonitor.css';

const { Text } = Typography;

const PerformanceMonitor = ({ renderMode }) => {
  const [stats, setStats] = useState({
    fps: 0,
    frameTime: 0,
    drawCalls: 0,
    triangles: 0
  });

  useFrame((state) => {
    const { renderer, clock } = state;
    
    if (renderer && renderer.info) {
      const info = renderer.info;
      const fps = Math.round(1 / clock.getDelta());
      const frameTime = Math.round(clock.getDelta() * 1000);
      
      setStats({
        fps: fps > 0 ? fps : 0,
        frameTime,
        drawCalls: info.render.calls || 0,
        triangles: info.render.triangles || 0
      });
    }
  });

  return (
    <Card className="performance-monitor" title="性能监控" size="small">
      <div className="stat-item">
        <Text>帧率 (FPS):</Text>
        <Text strong style={{ marginLeft: 8, color: stats.fps >= 60 ? '#52c41a' : '#faad14' }}>
          {stats.fps}
        </Text>
      </div>
      <div className="stat-item">
        <Text>每帧耗时:</Text>
        <Text strong style={{ marginLeft: 8 }}>
          {stats.frameTime} ms
        </Text>
      </div>
      <div className="stat-item">
        <Text>绘制调用:</Text>
        <Text strong style={{ marginLeft: 8 }}>
          {stats.drawCalls}
        </Text>
      </div>
      <div className="stat-item">
        <Text>三角形数量:</Text>
        <Text strong style={{ marginLeft: 8 }}>
          {stats.triangles}
        </Text>
      </div>
      <div className="stat-item">
        <Text>渲染模式:</Text>
        <Text strong style={{ marginLeft: 8 }}>
          {renderMode === 'webgpu' ? 'WebGPU' : 'WebGL2'}
        </Text>
      </div>
    </Card>
  );
};

export default PerformanceMonitor;
