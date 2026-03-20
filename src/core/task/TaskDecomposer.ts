export interface Task {
  id: string;
  objective: string;
  modules: Module[];
  status: 'pending' | 'in_progress' | 'completed';
  createdAt: Date;
  updatedAt: Date;
}

export interface Module {
  id: string;
  name: string;
  description: string;
  subTasks: SubTask[];
}

export interface SubTask {
  id: string;
  title: string;
  description: string;
  assignedTo?: string;
  status: 'pending' | 'claimed' | 'completed' | 'rework';
  priority: 'low' | 'medium' | 'high';
  result?: string;
  score?: number;
  reviewComment?: string;
}

export class TaskDecomposer {
  private tasks: Map<string, Task> = new Map();

  async decomposeObjective(objective: string): Promise<Task> {
    // 模拟任务分解逻辑
    const taskId = `task-${Date.now()}`;
    const task: Task = {
      id: taskId,
      objective,
      modules: [
        {
          id: `module-${Date.now()}`,
          name: '需求分析',
          description: '分析任务需求和约束',
          subTasks: [
            {
              id: `subtask-${Date.now()}`,
              title: '需求收集',
              description: '收集和分析用户需求',
              status: 'pending',
              priority: 'high'
            }
          ]
        }
      ],
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.tasks.set(taskId, task);
    return task;
  }

  async getTask(taskId: string): Promise<Task | undefined> {
    return this.tasks.get(taskId);
  }

  async assignSubTask(subTaskId: string, agentId: string): Promise<boolean> {
    for (const task of this.tasks.values()) {
      for (const module of task.modules) {
        const subTask = module.subTasks.find(st => st.id === subTaskId);
        if (subTask) {
          subTask.assignedTo = agentId;
          subTask.status = 'claimed';
          task.updatedAt = new Date();
          return true;
        }
      }
    }
    return false;
  }

  async submitSubTaskResult(subTaskId: string, result: string): Promise<boolean> {
    for (const task of this.tasks.values()) {
      for (const module of task.modules) {
        const subTask = module.subTasks.find(st => st.id === subTaskId);
        if (subTask) {
          subTask.result = result;
          subTask.status = 'completed';
          task.updatedAt = new Date();
          return true;
        }
      }
    }
    return false;
  }

  async reviewSubTask(subTaskId: string, score: number, comment: string): Promise<boolean> {
    for (const task of this.tasks.values()) {
      for (const module of task.modules) {
        const subTask = module.subTasks.find(st => st.id === subTaskId);
        if (subTask) {
          subTask.score = score;
          subTask.reviewComment = comment;
          subTask.status = score >= 3 ? 'completed' : 'rework';
          task.updatedAt = new Date();
          return true;
        }
      }
    }
    return false;
  }
}
