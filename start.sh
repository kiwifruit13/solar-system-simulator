#!/bin/bash

echo "========================================"
echo "太阳系模拟器 - 快速启动脚本"
echo "========================================"
echo ""

echo "[1/4] 检查环境..."
if ! command -v node &> /dev/null; then
    echo "错误: 未检测到Node.js，请先安装Node.js"
    exit 1
fi
echo "Node.js版本:"
node --version
echo ""

echo "[2/4] 安装后端依赖..."
cd backend
if [ ! -d "node_modules" ]; then
    npm install
else
    echo "后端依赖已安装"
fi
cd ..
echo ""

echo "[3/4] 安装前端依赖..."
cd frontend
if [ ! -d "node_modules" ]; then
    npm install
else
    echo "前端依赖已安装"
fi
cd ..
echo ""

echo "[4/4] 启动服务..."
echo ""
echo "启动后端服务 (端口 3001)..."
cd backend
npm start &
BACKEND_PID=$!
cd ..

echo "等待后端启动..."
sleep 3

echo "启动前端服务 (端口 3000)..."
cd frontend
npm start &
FRONTEND_PID=$!
cd ..

echo ""
echo "========================================"
echo "服务启动完成！"
echo "========================================"
echo "前端地址: http://localhost:3000"
echo "后端地址: http://localhost:3001"
echo "健康检查: http://localhost:3001/health"
echo "========================================"
echo ""
echo "按 Ctrl+C 停止所有服务"

# 等待用户中断
trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT TERM
wait
