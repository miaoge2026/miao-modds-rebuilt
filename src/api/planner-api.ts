import express from 'express';
import { TaskDecomposer } from '../core/task/TaskDecomposer';
import { AgentRegistry } from '../core/agents/AgentRegistry';

const router = express.Router();
const taskDecomposer = new TaskDecomposer();
const agentRegistry = new AgentRegistry();

// 任务分解接口
router.post('/tasks/decompose', async (req, res) => {
  try {
    const { objective } = req.body;
    
    if (!objective) {
      return res.status(400).json({ error: 'Objective is required' });
    }

    const task = await taskDecomposer.decomposeObjective(objective);
    res.json({
      success: true,
      taskId: task.id,
      modules: task.modules,
      message: 'Task decomposed successfully'
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to decompose task' });
  }
});

// 获取任务详情
router.get('/tasks/:taskId', async (req, res) => {
  try {
    const { taskId } = req.params;
    const task = await taskDecomposer.getTask(taskId);
    
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json({ success: true, task });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get task' });
  }
});

// Agent 注册接口
router.post('/agents/register', async (req, res) => {
  try {
    const { name, role, description, registrationToken } = req.body;
    
    if (!name || !role || !description || !registrationToken) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const agent = await agentRegistry.registerAgent(name, role, description, registrationToken);
    
    if (!agent) {
      return res.status(401).json({ error: 'Invalid registration token' });
    }

    res.json({
      success: true,
      agentId: agent.id,
      apiKey: agent.apiKey,
      role: agent.role,
      message: 'Agent registered successfully'
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to register agent' });
  }
});

// 获取所有 Agent
router.get('/agents', async (req, res) => {
  try {
    const agents = await agentRegistry.getAllAgents();
    res.json({ success: true, agents });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get agents' });
  }
});

// 获取特定角色的 Agent
router.get('/agents/:role', async (req, res) => {
  try {
    const { role } = req.params;
    const validRoles = ['planner', 'executor', 'reviewer', 'patrol'];
    
    if (!validRoles.includes(role)) {
      return res.status(400).json({ error: 'Invalid role' });
    }

    const agents = await agentRegistry.getAgentsByRole(role as any);
    res.json({ success: true, agents });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get agents by role' });
  }
});

export default router;
