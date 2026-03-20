import express from 'express';
import { TaskDecomposer } from '../core/task/TaskDecomposer';
import { AgentRegistry } from '../core/agents/AgentRegistry';
import { ReflectionLogSystem } from '../core/reflection/ReflectionLogSystem';

const router = express.Router();
const taskDecomposer = new TaskDecomposer();
const agentRegistry = new AgentRegistry();
const reflectionLogSystem = new ReflectionLogSystem();

// 认领子任务
router.post('/tasks/subtasks/:subTaskId/claim', async (req, res) => {
  try {
    const { subTaskId } = req.params;
    const { agentId, apiKey } = req.body;

    // 验证 API Key
    const agent = await agentRegistry.getAgentByApiKey(apiKey);
    if (!agent || agent.id !== agentId) {
      return res.status(401).json({ error: 'Invalid API key or agent ID' });
    }

    // 认领子任务
    const success = await taskDecomposer.assignSubTask(subTaskId, agentId);
    
    if (!success) {
      return res.status(404).json({ error: 'Sub-task not found or already assigned' });
    }

    res.json({
      success: true,
      message: 'Sub-task claimed successfully',
      subTaskId
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to claim sub-task' });
  }
});

// 提交子任务结果
router.post('/tasks/subtasks/:subTaskId/submit', async (req, res) => {
  try {
    const { subTaskId } = req.params;
    const { agentId, apiKey, result, logType } = req.body;

    // 验证 API Key
    const agent = await agentRegistry.getAgentByApiKey(apiKey);
    if (!agent || agent.id !== agentId) {
      return res.status(401).json({ error: 'Invalid API key or agent ID' });
    }

    // 提交结果
    const success = await taskDecomposer.submitSubTaskResult(subTaskId, result);
    
    if (!success) {
      return res.status(404).json({ error: 'Sub-task not found or not assigned to this agent' });
    }

    // 记录日志
    await reflectionLogSystem.createLog({
      agentId,
      subTaskId,
      action: 'submit',
      content: result,
      logType: logType || 'coding'
    });

    res.json({
      success: true,
      message: 'Result submitted successfully',
      subTaskId
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit result' });
  }
});

// 获取可用的子任务
router.get('/tasks/subtasks/available', async (req, res) => {
  try {
    const { agentId, apiKey } = req.query;

    // 验证 API Key
    const agent = await agentRegistry.getAgentByApiKey(apiKey as string);
    if (!agent || agent.id !== agentId) {
      return res.status(401).json({ error: 'Invalid API key or agent ID' });
    }

    // 获取所有任务并筛选可用的子任务
    const allTasks = await getAllTasksFromDecomposer();
    const availableSubTasks: any[] = [];

    allTasks.forEach(task => {
      task.modules.forEach(module => {
        module.subTasks.forEach(subTask => {
          if (subTask.status === 'pending' && 
              (agent.role === 'executor' || agent.capabilities.includes('task_claiming'))) {
            availableSubTasks.push({
              subTaskId: subTask.id,
              title: subTask.title,
              description: subTask.description,
              priority: subTask.priority,
              moduleName: module.name,
              taskObjective: task.objective
            });
          }
        });
      });
    });

    res.json({ success: true, subTasks: availableSubTasks });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get available sub-tasks' });
  }
});

// 获取 Agent 的反思日志
router.get('/agents/:agentId/reflections', async (req, res) => {
  try {
    const { agentId } = req.params;
    const { apiKey } = req.query;

    // 验证 API Key
    const agent = await agentRegistry.getAgentByApiKey(apiKey as string);
    if (!agent || agent.id !== agentId) {
      return res.status(401).json({ error: 'Invalid API key or agent ID' });
    }

    const reflections = await reflectionLogSystem.getLogsByAgent(agentId);
    res.json({ success: true, reflections });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get reflection logs' });
  }
});

async function getAllTasksFromDecomposer() {
  // 这里应该从 TaskDecomposer 获取所有任务
  // 为了简单起见，返回空数组
  return [];
}

export default router;
