# 快速启动指南

## 方式一: 使用Docker Compose (最简单)

### 前置要求
- Docker Desktop已安装
- Docker Compose已安装

### 启动步骤

1. **打开终端/命令提示符**
2. **进入项目目录**
```bash
cd solar-system-simulator
```

3. **启动所有服务**
```bash
docker-compose up -d
```

4. **等待服务启动** (约1-2分钟)
5. **访问应用**
- 前端: http://localhost
- 后端API: http://localhost:3001
- 健康检查: http://localhost:3001/health

### 停止服务
```bash
docker-compose down
```

### 查看日志
```bash
docker-compose logs -f
```

---

## 方式二: 本地开发 (需要手动配置数据库)

### 前置要求
- Node.js 18+
- PostgreSQL 12+
- Redis 6+

### Windows系统

1. **双击运行启动脚本**
```
start.bat
```

脚本会自动:
- 检查Node.js环境
- 安装前后端依赖
- 启动后端服务(端口3001)
- 启动前端服务(端口3000)

2. **访问应用**
- 前端: http://localhost:3000
- 后端: http://localhost:3001

### Linux/Mac系统

1. **赋予执行权限**
```bash
chmod +x start.sh
```

2. **运行启动脚本**
```bash
./start.sh
```

3. **访问应用**
- 前端: http://localhost:3000
- 后端: http://localhost:3001

---

## 手动启动步骤 (如果脚本失败)

### 1. 配置数据库

**安装PostgreSQL**
- Windows: https://www.postgresql.org/download/windows/
- Mac: `brew install postgresql@15`
- Linux: `sudo apt install postgresql`

**创建数据库**
```bash
# Windows
psql -U postgres

# Linux/Mac
sudo -u postgres psql
```

在PostgreSQL命令行中执行:
```sql
CREATE DATABASE solar_system;
\q
```

**初始化数据**
```bash
cd backend
psql -U postgres -d solar_system -f database/init.sql
psql -U postgres -d solar_system -f database/seed.sql
```

### 2. 配置Redis

**安装Redis**
- Windows: https://github.com/microsoftarchive/redis/releases
- Mac: `brew install redis && brew services start redis`
- Linux: `sudo apt install redis-server && sudo systemctl start redis`

### 3. 启动后端

```bash
cd backend
npm install
cp .env.example .env
# 编辑.env文件,配置数据库密码
npm start
```

### 4. 启动前端

```bash
cd frontend
npm install
npm start
```

---

## 验证安装

### 1. 检查后端健康状态
```bash
curl http://localhost:3001/health
```
应该返回: `{"status":"ok","timestamp":"..."}`

### 2. 测试API
```bash
curl http://localhost:3001/api/planets
```
应该返回行星数据JSON数组

### 3. 访问前端
打开浏览器访问 http://localhost:3000

应该看到:
- 3D太阳系场景
- 太阳和8大行星
- 控制面板(左上角)
- 性能监控(右上角)

---

## 常见问题

### Q: Docker启动失败?
A: 
1. 确认Docker Desktop正在运行
2. 检查端口是否被占用: `netstat -ano | findstr :3001`
3. 查看日志: `docker-compose logs`

### Q: 数据库连接失败?
A:
1. 确认PostgreSQL服务正在运行
2. 检查backend/.env中的数据库配置
3. 确认数据库已创建: `psql -U postgres -l`

### Q: 前端无法连接后端?
A:
1. 确认后端服务正常运行: 访问 http://localhost:3001/health
2. 检查浏览器控制台是否有CORS错误
3. 确认前端package.json中的proxy配置

### Q: 页面显示"加载中..."?
A:
1. 检查后端API是否正常: http://localhost:3001/api/planets
2. 查看浏览器控制台错误信息
3. 确认网络连接正常

### Q: WebGPU未启用?
A:
1. 更新浏览器到最新版本
2. Chrome: 访问 chrome://flags/#enable-unsafe-webgpu
3. Firefox: 访问 about:config, 设置 dom.webgpu.enabled = true

---

## 下一步

- 阅读 [README.md](README.md) 了解完整功能
- 查看 [02.md](02.md) 了解技术实现细节
- 查看 [太阳系.md](太阳系.md) 了解WebGPU优化方案

---

## 技术支持

遇到问题?
1. 查看 README.md 中的常见问题部分
2. 检查浏览器控制台和终端日志
3. 提交Issue到项目仓库

---

**祝您使用愉快!** 🚀
