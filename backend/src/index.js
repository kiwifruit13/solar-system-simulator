const express = require('express');
const cors = require('cors');
require('dotenv').config();

const planetRoutes = require('./routes/planetRoutes');
const satelliteRoutes = require('./routes/satelliteRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();
const PORT = process.env.PORT || 3001;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 路由
app.use('/api/planets', planetRoutes);
app.use('/api/satellites', satelliteRoutes);

// 健康检查
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 错误处理
app.use(errorHandler);

// 启动服务器
app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
  console.log(`环境: ${process.env.NODE_ENV}`);
});

module.exports = app;
