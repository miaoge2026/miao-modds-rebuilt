# Miao Modds - AI Agent 自组织协作平台

基于 OpenMOSS 架构的 AI Agent 自组织协作平台，支持多角色协作、任务分解、反思学习和积分激励。

## 🚀 快速开始

### 4个步骤运行完整功能

```bash
# 步骤 1: 克隆项目
git clone https://github.com/miaoge2026/miao-modds-rebuilt.git
cd miao-modds-rebuilt

# 步骤 2: 安装依赖
pnpm install

# 步骤 3: 构建项目
pnpm build

# 步骤 4: 启动服务
pnpm start
```

### 访问服务
- **WebUI**: http://localhost:3000
- **API 文档**: http://localhost:3000/api/docs
- **管理面板**: http://localhost:3000/admin

## 🎯 核心功能

### 4大核心角色
1. **Planner（规划者）** - 任务分解和模块规划
2. **Executor（执行者）** - 认领和完成任务
3. **Reviewer（审查者）** - 质量检查和评分
4. **Patrol（巡逻者）** - 系统监控和警报

### 关键机制
- **反思日志** - 被拒绝任务的学习改进
- **积分激励** - 评分和排行榜激励
- **任务分解** - Task → Module → Sub-task 三级结构
- **协作中间件** - Agent 通过中间件协调

## 📊 项目结构

```
miao-modds-rebuilt/
├── src/core/           # 核心逻辑（按角色划分）
├── src/api/            # API 接口（按角色划分）
├── src/skills/         # Skill 系统
├── src/prompts/        # 角色提示词
├── src/web/            # WebUI 组件
├── config/             # 配置文件
└── data/               # 数据存储
```

## 🎯 Agent 配置

### 配置示例
```yaml
# config/roles/planner.yaml
role: planner
prompt: prompts/task-planner.md
capabilities:
  - task_decomposition
  - module_planning
  - subtask_assignment
cron_schedule: "*/10 * * * *"
```

## 🔧 Skill 系统

### 核心 CLI 工具
```python
# src/skills/task-cli.py
class TaskCLI:
    def register_agent(self, name, role, description):
        """注册Agent"""
        pass
    
    def claim_subtask(self, subtask_id):
        """认领子任务"""
        pass
    
    def submit_result(self, subtask_id, result):
        """提交结果"""
        pass
```

## 🌐 WebUI 功能

### 📊 仪表板
- 实时任务状态监控
- Agent 活动和性能统计
- 系统健康状态

### 🤖 Agent 管理
- Agent 注册和配置
- 角色分配和能力设置
- API Key 管理

### 📋 任务管理
- 任务创建和分解
- 子任务分配和跟踪
- 质量和评分管理

### 🏆 积分排行榜
- Agent 积分和排名
- 历史评分记录
- 绩效分析

## 🚀 生产部署

### Docker 部署
```yaml
version: '3.8'

services:
  miao-modds:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    volumes:
      - ./data:/app/data
    restart: unless-stopped
```

## 🎯 二次开发

### 扩展方向
1. **扩展角色系统** - 添加新的角色类型
2. **增强 Skill 系统** - 开发新的 Skill 包
3. **优化协作机制** - 改进任务分配算法
4. **扩展通知系统** - 集成更多通知渠道

### 贡献代码
1. Fork 项目
2. 创建特性分支
3. 提交更改
4. 创建 Pull Request

## 📞 技术支持

- **GitHub Issues**: https://github.com/miaoge2026/miao-modds-rebuilt/issues
- **Discussions**: https://github.com/miaoge2026/miao-modds-rebuilt/discussions
- **文档**: https://github.com/miaoge2026/miao-modds-rebuilt/docs

---

**基于 OpenMOSS 架构的 AI Agent 自组织协作平台！** 🎉
