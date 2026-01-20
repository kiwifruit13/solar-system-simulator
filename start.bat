@echo off
echo ========================================
echo 太阳系模拟器 - 快速启动脚本
echo ========================================
echo.

echo [1/4] 检查环境...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 错误: 未检测到Node.js，请先安装Node.js
    pause
    exit /b 1
)
echo Node.js版本:
node --version
echo.

echo [2/4] 安装后端依赖...
cd backend
if not exist node_modules (
    call npm install
) else (
    echo 后端依赖已安装
)
cd ..
echo.

echo [3/4] 安装前端依赖...
cd frontend
if not exist node_modules (
    call npm install
) else (
    echo 前端依赖已安装
)
cd ..
echo.

echo [4/4] 启动服务...
echo.
echo 启动后端服务 (端口 3001)...
start cmd /k "cd backend && npm start"

echo 等待后端启动...
timeout /t 3 /nobreak >nul

echo 启动前端服务 (端口 3000)...
start cmd /k "cd frontend && npm start"

echo.
echo ========================================
echo 服务启动完成！
echo ========================================
echo 前端地址: http://localhost:3000
echo 后端地址: http://localhost:3001
echo 健康检查: http://localhost:3001/health
echo ========================================
echo.
echo 按任意键关闭此窗口...
pause >nul
