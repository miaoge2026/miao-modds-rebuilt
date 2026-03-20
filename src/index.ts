import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import path from 'path';
import { TaskDecomposer } from './core/task/TaskDecomposer';
import { AgentRegistry } from './core/agents/AgentRegistry';
import { ReflectionLogSystem } from './core/reflection/ReflectionLogSystem';
import { ScoringSystem } from './core/scoring/ScoringSystem';
import { PlannerAPI } from './api/planner-api';
import { ExecutorAPI } from './api/executor-api';
import { ReviewerAPI } from './api/reviewer-api';
import { PatrolAPI } from './api/patrol-api';

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

// 中间件
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 静态文件
app.use(express.static(path.join(__dirname, '../public')));

// API 路由
app.use('/api/planner', PlannerAPI);
app.use('/api/executor', ExecutorAPI);
app.use('/api/reviewer', ReviewerAPI);
app.use('/api/patrol', PatrolAPI);

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    platform: 'Miao Modds',
    version: '1.0.0'
  });
});

// WebUI
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// WebSocket 连接
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// 启动服务器
server.listen(PORT, () => {
  console.log(`🚀 Miao Modds Platform running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`📋 API docs: http://localhost:${PORT}/api/docs`);
});

export default app;
