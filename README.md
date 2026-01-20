# 太阳系模拟器

一个基于Web的太阳系行星及卫星运转模拟程序，采用前后端分离架构，支持3D可视化、WebGPU渲染、真实轨道计算等功能。

## 项目简介

本项目是一个完整的太阳系模拟系统，包含以下核心功能：

- **3D可视化渲染**：使用Three.js和React Three Fiber实现逼真的3D行星渲染
- **WebGPU支持**：优先使用WebGPU渲染，自动降级到WebGL2
- **真实轨道计算**：基于开普勒定律实现精确的行星轨道计算
- **交互式控制**：支持播放/暂停、速度调节、视角控制等交互功能
- **性能监控**：实时监控渲染性能，包括FPS、绘制调用等指标
- **数据管理**：完整的后端API，支持行星和卫星数据的查询

## 技术栈

### 前端技术
- **框架**：React 18
- **3D渲染**：Three.js + React Three Fiber
- **状态管理**：Recoil
- **UI组件**：Ant Design 5.x
- **HTTP客户端**：Axios
- **路由**：React Router DOM

### 后端技术
- **运行时**：Node.js 18+
- **框架**：Express
- **数据库**：PostgreSQL
- **缓存**：Redis
- **API**：RESTful API

### 部署技术
- **容器化**：Docker + Docker Compose
- **编排**：Kubernetes
- **Web服务器**：Nginx

## 项目结构

```
solar-system-simulator/
├── frontend/                 # 前端项目
│   ├── src/
│   │   ├── components/       # React组件
│   │   │   ├── Planet3D/   # 行星3D组件
│   │   │   ├── ControlPanel/ # 控制面板
│   │   │   ├── PerformanceMonitor/ # 性能监控
│   │   │   └── Loading/    # 加载组件
│   │   ├── hooks/          # 自定义Hooks
│   │   ├── pages/          # 页面组件
│   │   ├── services/       # API服务
│   │   ├── utils/          # 工具函数
│   │   ├── recoil/         # 状态管理
│   │   └── shaders/       # WebGPU着色器
│   ├── public/             # 静态资源
│   ├── package.json
│   └── Dockerfile
├── backend/                # 后端项目
│   ├── src/
│   │   ├── controllers/    # 控制器
│   │   ├── services/       # 业务逻辑
│   │   ├── routes/         # 路由配置
│   │   ├── middlewares/    # 中间件
│   │   └── config/        # 配置文件
│   ├── database/           # 数据库脚本
│   ├── package.json
│   └── Dockerfile
├── k8s/                   # Kubernetes配置
├── docker-compose.yml      # Docker Compose配置
└── README.md
```

## 环境要求

### 开发环境
- Node.js >= 18.0.0
- PostgreSQL >= 12.0
- Redis >= 6.0
- npm 或 yarn

### 生产环境
- Docker >= 20.10
- Docker Compose >= 2.0
- Kubernetes >= 1.20 (可选)

## 快速开始

### 方式一：Docker Compose部署（推荐）

1. **克隆项目**
```bash
git clone https://github.com/your-username/solar-system-simulator.git
cd solar-system-simulator
```

2. **启动所有服务**
```bash
docker-compose up -d
```

3. **访问应用**
- 前端：http://localhost
- 后端API：http://localhost:3001
- 健康检查：http://localhost:3001/health

### 方式二：本地开发

#### 1. 数据库配置

**安装PostgreSQL**
```bash
# Windows
# 下载并安装PostgreSQL: https://www.postgresql.org/download/windows/

# macOS
brew install postgresql@15
brew services start postgresql@15

# Linux (Ubuntu/Debian)
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

**创建数据库**
```bash
# 连接到PostgreSQL
psql -U postgres

# 创建数据库
CREATE DATABASE solar_system;

# 退出
\q
```

**初始化数据库**
```bash
cd backend
psql -U postgres -d solar_system -f database/init.sql
psql -U postgres -d solar_system -f database/seed.sql
```

#### 2. Redis配置

**安装Redis**
```bash
# Windows
# 下载并安装Redis: https://github.com/microsoftarchive/redis/releases

# macOS
brew install redis
brew services start redis

# Linux (Ubuntu/Debian)
sudo apt update
sudo apt install redis-server
sudo systemctl start redis
```

#### 3. 后端配置

**安装依赖**
```bash
cd backend
npm install
```

**配置环境变量**
```bash
cp .env.example .env
# 编辑.env文件，配置数据库和Redis连接信息
```

**启动后端服务**
```bash
npm start
# 或开发模式
npm run dev
```

后端服务将在 http://localhost:3001 启动

#### 4. 前端配置

**安装依赖**
```bash
cd frontend
npm install
```

**启动前端服务**
```bash
npm start
```

前端服务将在 http://localhost:3000 启动

## 功能说明

### 3D场景控制

- **鼠标左键拖拽**：旋转视角
- **鼠标右键拖拽**：平移视角
- **鼠标滚轮**：缩放视角
- **控制面板**：
  - 播放/暂停：控制模拟的运行
  - 速度调节：调整模拟速度（0.1x - 10x）
  - 重置：重置模拟时间到初始状态

### 性能监控

右上角显示实时性能指标：
- **帧率 (FPS)**：当前渲染帧率
- **每帧耗时**：单帧渲染时间（毫秒）
- **绘制调用**：每帧的绘制调用次数
- **三角形数量**：当前场景的三角形总数
- **渲染模式**：当前使用的渲染器（WebGPU/WebGL2）

### API接口

#### 行星接口
- `GET /api/planets` - 获取所有行星
- `GET /api/planets/:id` - 获取指定行星详情
- `GET /api/planets/:id/satellites` - 获取指定行星的卫星

#### 卫星接口
- `GET /api/satellites/planet/:planetId` - 获取指定行星的所有卫星
- `GET /api/satellites/:id` - 获取指定卫星详情

#### 健康检查
- `GET /health` - 服务健康状态

## Docker部署

### 构建镜像

```bash
# 构建前端镜像
docker build -t solar-system-frontend ./frontend

# 构建后端镜像
docker build -t solar-system-backend ./backend
```

### 使用Docker Compose

```bash
# 启动所有服务
docker-compose up -d

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down

# 停止并删除数据卷
docker-compose down -v
```

## Kubernetes部署

### 前置要求
- kubectl已安装并配置
- 可访问的Kubernetes集群
- Docker镜像仓库（如Docker Hub）

### 部署步骤

1. **构建并推送镜像**
```bash
# 构建镜像
docker build -t your-registry/solar-system-frontend:latest ./frontend
docker build -t your-registry/solar-system-backend:latest ./backend

# 推送到镜像仓库
docker push your-registry/solar-system-frontend:latest
docker push your-registry/solar-system-backend:latest
```

2. **更新Kubernetes配置**
编辑 `k8s/` 目录下的YAML文件，更新镜像地址和配置参数。

3. **部署到Kubernetes**
```bash
# 部署Secrets
kubectl apply -f k8s/secrets.yaml

# 部署后端
kubectl apply -f k8s/backend-deployment.yaml

# 部署前端
kubectl apply -f k8s/frontend-deployment.yaml

# 查看部署状态
kubectl get pods
kubectl get services
```

4. **访问应用**
```bash
# 获取前端服务的外部IP
kubectl get service solar-system-frontend

# 通过外部IP访问应用
```

## 开发指南

### 添加新行星

1. **数据库操作**
```sql
INSERT INTO planets (name, type, mass, radius, temperature, orbital_radius, orbital_period, 
                   axial_tilt, atmosphere, surface_features, color, rotation_speed, metalness, roughness)
VALUES ('新行星名称', '行星类型', 质量, 半径, 温度, 轨道半径, 公转周期, 
        轴倾角, '大气成分JSON', '表面特征JSON', '颜色', 自转速度, 金属度, 粗糙度);
```

2. **前端会自动加载新行星数据**

### 自定义纹理

1. 将纹理文件放置在 `frontend/src/assets/textures/planets/[planet_id]/` 目录
2. 支持的格式：PNG, JPG, KTX2（WebGPU优化）
3. 纹理类型：
   - `diffuse.png` - 漫反射贴图
   - `normal.png` - 法线贴图
   - `specular.png` - 高光贴图

### WebGPU优化

项目支持WebGPU渲染以提升性能：

1. **浏览器要求**
   - Chrome >= 113
   - Firefox >= 121
   - Edge >= 113

2. **启用WebGPU**
   - Chrome: 访问 `chrome://flags/#enable-unsafe-webgpu`
   - Firefox: 访问 `about:config`，设置 `dom.webgpu.enabled` 为 `true`

3. **自动降级**
   - 不支持WebGPU时自动使用WebGL2
   - 可通过控制面板查看当前渲染模式

## 常见问题

### 1. 前端无法连接后端API

**问题**：前端页面显示"获取行星数据失败"

**解决方案**：
- 检查后端服务是否正常运行：`curl http://localhost:3001/health`
- 检查前端 `package.json` 中的 `proxy` 配置
- 检查后端 `src/index.js` 中的CORS配置

### 2. 数据库连接失败

**问题**：后端启动时报错"数据库连接错误"

**解决方案**：
- 确认PostgreSQL服务正在运行
- 检查 `backend/.env` 文件中的数据库配置
- 确认数据库已创建：`psql -U postgres -l`

### 3. Redis连接失败

**问题**：后端启动时报错"Redis连接错误"

**解决方案**：
- 确认Redis服务正在运行：`redis-cli ping`
- 检查 `backend/.env` 文件中的Redis配置
- 如果不需要Redis，可以暂时注释掉相关代码

### 4. WebGPU未启用

**问题**：性能监控显示"WebGL2"而非"WebGPU"

**解决方案**：
- 确认浏览器版本支持WebGPU
- 检查浏览器WebGPU标志是否启用
- 更新浏览器到最新版本

### 5. Docker容器启动失败

**问题**：`docker-compose up` 报错

**解决方案**：
- 检查Docker和Docker Compose版本
- 查看容器日志：`docker-compose logs [service_name]`
- 确保端口未被占用：`netstat -ano | findstr :3001`

## 性能优化建议

1. **纹理优化**
   - 使用KTX2压缩纹理格式
   - 合理设置纹理分辨率
   - 启用Mipmap

2. **模型优化**
   - 使用LOD（细节层次）技术
   - 减少不必要的多边形
   - 使用实例化渲染

3. **渲染优化**
   - 启用WebGPU渲染
   - 使用Compute Shader加速计算
   - 合理设置渲染距离

4. **缓存优化**
   - 利用Redis缓存API响应
   - 使用浏览器缓存静态资源
   - 实现客户端数据缓存

## 贡献指南

欢迎贡献代码！请遵循以下步骤：

1. Fork本仓库
2. 创建特性分支：`git checkout -b feature/AmazingFeature`
3. 提交更改：`git commit -m 'Add some AmazingFeature'`
4. 推送到分支：`git push origin feature/AmazingFeature`
5. 提交Pull Request

## 许可证

本项目采用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

## 联系方式

- 项目主页：https://github.com/your-username/solar-system-simulator
- 问题反馈：https://github.com/your-username/solar-system-simulator/issues
- 邮箱：your-email@example.com

## 致谢

感谢以下开源项目：

- [Three.js](https://threejs.org/)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- [Recoil](https://recoiljs.org/)
- [Ant Design](https://ant.design/)
- [Express](https://expressjs.com/)
- [PostgreSQL](https://www.postgresql.org/)
- [Redis](https://redis.io/)

---

**注意**：本项目仅用于学习和演示目的，部分天文数据可能不完全准确。如需精确的天文数据，请参考NASA等官方机构的数据源。
