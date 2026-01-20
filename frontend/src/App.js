import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Routes, Route } from 'react-router-dom';
import { getRenderMode } from './utils/webgpuDetector';
import { Loading } from './components/Loading/Loading';
import { MainScene } from './pages/IndexPage/MainScene';
import { ControlPanel } from './components/ControlPanel/ControlPanel';
import { PerformanceMonitor } from './components/PerformanceMonitor/PerformanceMonitor';
import './App.css';

function App() {
  const [renderMode, setRenderMode] = useState(null);

  useEffect(() => {
    const initRenderer = async () => {
      const mode = await getRenderMode();
      setRenderMode(mode);
    };

    initRenderer();
  }, []);

  if (!renderMode) return <Loading />;

  return (
    <div className="app-container">
      <Canvas
        camera={{ position: [0, 0, 100], fov: 45 }}
        dpr={[1, 2]}
        gl={{ preserveDrawingBuffer: true }}
      >
        <Suspense fallback={<Loading />}>
          <MainScene renderMode={renderMode} />
        </Suspense>
      </Canvas>
      
      <ControlPanel renderMode={renderMode} onRenderModeChange={setRenderMode} />
      <PerformanceMonitor renderMode={renderMode} />
    </div>
  );
}

export default App;
