/**
 * 检测浏览器是否支持 WebGPU
 * @returns {Promise<boolean>}
 */
export const isWebGPUSupported = async () => {
  if (!navigator.gpu) return false;
  
  try {
    // 检测是否能获取到有效的适配器和设备
    const adapter = await navigator.gpu.requestAdapter();
    if (!adapter) return false;
    
    const device = await adapter.requestDevice();
    if (!device) return false;
    
    // 释放设备资源
    device.destroy();
    return true;
  } catch (error) {
    console.warn('WebGPU 检测失败:', error);
    return false;
  }
};

/**
 * 获取当前渲染模式（WebGPU/ WebGL2）
 * @returns {Promise<string>} "webgpu" 或 "webgl2"
 */
export const getRenderMode = async () => {
  const hasWebGPU = await isWebGPUSupported();
  return hasWebGPU ? "webgpu" : "webgl2";
};
