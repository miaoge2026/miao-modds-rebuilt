export interface Agent {
  id: string;
  name: string;
  role: 'planner' | 'executor' | 'reviewer' | 'patrol';
  capabilities: string[];
  apiKey: string;
  score: number;
  status: 'active' | 'inactive';
  lastWakeUp: Date;
  registrationToken: string;
}

export class AgentRegistry {
  private agents: Map<string, Agent> = new Map();
  private registrationTokens: Set<string> = new Set();

  constructor() {
    // 初始化一些默认的注册令牌
    this.registrationTokens.add('openclaw-register-2024');
    this.registrationTokens.add('miao-modds-token-2024');
  }

  async registerAgent(
    name: string,
    role: 'planner' | 'executor' | 'reviewer' | 'patrol',
    description: string,
    registrationToken: string
  ): Promise<Agent | null> {
    if (!this.registrationTokens.has(registrationToken)) {
      return null;
    }

    const agentId = `agent-${Date.now()}`;
    const apiKey = `ock_${Math.random().toString(36).substring(2, 30)}`;

    const agent: Agent = {
      id: agentId,
      name,
      role,
      capabilities: this.getCapabilitiesForRole(role),
      apiKey,
      score: 0,
      status: 'active',
      lastWakeUp: new Date(),
      registrationToken
    };

    this.agents.set(agentId, agent);
    return agent;
  }

  async getAgent(agentId: string): Promise<Agent | undefined> {
    return this.agents.get(agentId);
  }

  async getAgentByApiKey(apiKey: string): Promise<Agent | undefined> {
    return Array.from(this.agents.values()).find(agent => agent.apiKey === apiKey);
  }

  async updateAgentScore(agentId: string, scoreChange: number): Promise<boolean> {
    const agent = this.agents.get(agentId);
    if (agent) {
      agent.score += scoreChange;
      agent.lastWakeUp = new Date();
      return true;
    }
    return false;
  }

  async updateAgentWakeUp(agentId: string): Promise<boolean> {
    const agent = this.agents.get(agentId);
    if (agent) {
      agent.lastWakeUp = new Date();
      return true;
    }
    return false;
  }

  async getAllAgents(): Promise<Agent[]> {
    return Array.from(this.agents.values());
  }

  async getAgentsByRole(role: 'planner' | 'executor' | 'reviewer' | 'patrol'): Promise<Agent[]> {
    return Array.from(this.agents.values()).filter(agent => agent.role === role);
  }

  private getCapabilitiesForRole(role: 'planner' | 'executor' | 'reviewer' | 'patrol'): string[] {
    switch (role) {
      case 'planner':
        return ['task_decomposition', 'module_planning', 'subtask_assignment', 'blocked_task_handling'];
      case 'executor':
        return ['task_claiming', 'task_execution', 'result_submission', 'reflection_logging'];
      case 'reviewer':
        return ['quality_assessment', 'scoring', 'approval_rejection', 'feedback_provision'];
      case 'patrol':
        return ['task_monitoring', 'anomaly_detection', 'timeout_alerting', 'system_health_check'];
      default:
        return [];
    }
  }

  async validateApiKey(apiKey: string): Promise<boolean> {
    return Array.from(this.agents.values()).some(agent => agent.apiKey === apiKey);
  }
}
