import React from 'react';
import { Button, Slider, Card, Typography, Space } from 'antd';
import { PlayCircleOutlined, PauseCircleOutlined, ReloadOutlined } from '@ant-design/icons';
import useSimulation from '../../hooks/useSimulation';
import './ControlPanel.css';

const { Title, Text } = Typography;

const ControlPanel = ({ renderMode, onRenderModeChange }) => {
  const { isPlaying, speed, time, togglePlay, setSpeed, resetSimulation } = useSimulation();

  return (
    <Card className="control-panel" title="控制面板" size="small">
      <Space direction="vertical" style={{ width: '100%' }}>
        <div className="control-section">
          <Text>渲染模式:</Text>
          <Text strong style={{ marginLeft: 8 }}>
            {renderMode === 'webgpu' ? 'WebGPU' : 'WebGL2'}
          </Text>
        </div>

        <div className="control-section">
          <Text>模拟时间:</Text>
          <Text strong style={{ marginLeft: 8 }}>
            {time.toFixed(2)} 天
          </Text>
        </div>

        <div className="control-section">
          <Text>模拟速度:</Text>
          <Slider
            min={0.1}
            max={10}
            step={0.1}
            value={speed}
            onChange={setSpeed}
            style={{ marginTop: 8 }}
          />
        </div>

        <div className="control-buttons">
          <Button
            type="primary"
            icon={isPlaying ? <PauseCircleOutlined /> : <PlayCircleOutlined />}
            onClick={togglePlay}
          >
            {isPlaying ? '暂停' : '播放'}
          </Button>
          <Button
            icon={<ReloadOutlined />}
            onClick={resetSimulation}
          >
            重置
          </Button>
        </div>
      </Space>
    </Card>
  );
};

export default ControlPanel;
