// ============================================================================
// PLANNING ENGINE - Autonomous Orchestration & Coordination
// ============================================================================

import { Tournament, Entity, Task, Plan, Schedule } from '@/types/planning';

export interface Task {
  id: string;
  name: string;
  duration: number;
  dependencies: string[];
  priority: number;
  assignee?: string;
  status: 'pending' | 'active' | 'completed' | 'failed';
}

export interface Plan {
  id: string;
  name: string;
  objectives: string[];
  tasks: Task[];
  timeline: Timeline;
  resources: ResourceAllocation;
  contingencies: Contingency[];
}

export interface Timeline {
  start: number;
  end: number;
  milestones: Milestone[];
}

export interface Milestone {
  id: string;
  name: string;
  dueDate: number;
  tasks: string[];
  status: 'pending' | 'on-track' | 'at-risk' | 'completed';
}

export interface ResourceAllocation {
  personnel: PersonnelAllocation;
  equipment: EquipmentAllocation;
  budget: BudgetAllocation;
}

export interface PersonnelAllocation {
  staff: number;
  volunteers: number;
  specialists: string[];
}

export interface EquipmentAllocation {
  vehicles: string[];
  devices: string[];
  tools: string[];
}

export interface BudgetAllocation {
  total: number;
  allocated: number;
  contingency: number;
}

export interface Contingency {
  trigger: string;
  response: string;
  probability: number;
}

export interface Schedule {
  id: string;
  taskId: string;
  assignee: string;
  startTime: number;
  endTime: number;
  status: 'scheduled' | 'in-progress' | 'completed';
}

export class PlanningEngine {
  private plans: Map<string, Plan> = new Map();
  private schedules: Schedule[] = [];
  private tasks: Map<string, Task> = new Map();

  // Generate comprehensive operational plans
  async generatePlan(
    name: string,
    objectives: string[],
    constraints: Record<string, any>
  ): Promise<Plan> {
    const tasks = await this.decomposeTasks(objectives, constraints);
    const timeline = this.createTimeline(tasks, constraints);
    const resources = this.allocateResources(tasks, constraints);
    const contingencies = this.planContingencies(objectives, constraints);

    const plan: Plan = {
      id: this.generateId(),
      name,
      objectives,
      tasks,
      timeline,
      resources,
      contingencies,
    };

    this.plans.set(plan.id, plan);
    return plan;
  }

  private async decomposeTasks(
    objectives: string[],
    constraints: Record<string, any>
  ): Promise<Task[]> {
    const tasks: Task[] = [];

    for (const objective of objectives) {
      const subtasks = this.breakdownObjective(objective);
      tasks.push(...subtasks);
    }

    // Establish dependencies
    this.establishDependencies(tasks);

    // Prioritize tasks
    this.prioritizeTasks(tasks, constraints);

    return tasks;
  }

  private breakdownObjective(objective: string): Task[] {
    // Hierarchical task breakdown
    const tasks: Task[] = [];

    if (objective.includes('security')) {
      tasks.push(
        { id: this.generateId(), name: 'Deploy security personnel', duration: 300, dependencies: [], priority: 10, status: 'pending' },
        { id: this.generateId(), name: 'Initialize surveillance system', duration: 600, dependencies: [], priority: 9, status: 'pending' },
        { id: this.generateId(), name: 'Conduct perimeter sweep', duration: 1800, dependencies: [], priority: 8, status: 'pending' }
      );
    }

    if (objective.includes('logistics')) {
      tasks.push(
        { id: this.generateId(), name: 'Arrange transportation', duration: 2400, dependencies: [], priority: 8, status: 'pending' },
        { id: this.generateId(), name: 'Coordinate equipment delivery', duration: 1800, dependencies: [], priority: 7, status: 'pending' }
      );
    }

    if (objective.includes('operations')) {
      tasks.push(
        { id: this.generateId(), name: 'Setup operations center', duration: 3600, dependencies: [], priority: 10, status: 'pending' },
        { id: this.generateId(), name: 'Configure communication systems', duration: 1800, dependencies: [], priority: 9, status: 'pending' }
      );
    }

    return tasks;
  }

  private establishDependencies(tasks: Task[]): void {
    // Identify and establish task dependencies
    for (let i = 0; i < tasks.length; i++) {
      for (let j = i + 1; j < tasks.length; j++) {
        if (this.isDependentOn(tasks[i], tasks[j])) {
          tasks[j].dependencies.push(tasks[i].id);
        }
      }
    }
  }

  private isDependentOn(task1: Task, task2: Task): boolean {
    // Logic to determine if task2 depends on task1
    const priorSequence = [
      'Deploy security personnel',
      'Initialize surveillance system',
      'Conduct perimeter sweep',
      'Setup operations center',
      'Configure communication systems',
    ];

    const idx1 = priorSequence.indexOf(task1.name);
    const idx2 = priorSequence.indexOf(task2.name);

    return idx1 < idx2 && idx1 !== -1 && idx2 !== -1;
  }

  private prioritizeTasks(tasks: Task[], constraints: Record<string, any>): void {
    // Prioritize based on criticality
    tasks.sort((a, b) => {
      const criticalityA = this.calculateCriticality(a.name);
      const criticalityB = this.calculateCriticality(b.name);
      return criticalityB - criticalityA;
    });
  }

  private calculateCriticality(taskName: string): number {
    if (taskName.includes('security')) return 10;
    if (taskName.includes('operations')) return 9;
    if (taskName.includes('communication')) return 8;
    if (taskName.includes('logistics')) return 7;
    return 5;
  }

  private createTimeline(tasks: Task[], constraints: Record<string, any>): Timeline {
    let totalDuration = 0;
    const milestones: Milestone[] = [];

    const sortedTasks = [...tasks].sort((a, b) => {
      const aEnd = a.duration + (a.dependencies.length * 300);
      const bEnd = b.duration + (b.dependencies.length * 300);
      return aEnd - bEnd;
    });

    // Create milestones every hour or at key points
    let currentTime = 0;
    let milestoneCount = 0;

    for (const task of sortedTasks) {
      totalDuration += task.duration;
      currentTime += task.duration;

      if (currentTime > (milestoneCount + 1) * 3600 || task.priority >= 9) {
        milestones.push({
          id: this.generateId(),
          name: `Milestone ${milestones.length + 1}`,
          dueDate: currentTime,
          tasks: [task.id],
          status: 'pending',
        });
        milestoneCount++;
      }
    }

    return {
      start: Date.now(),
      end: Date.now() + totalDuration * 1000,
      milestones,
    };
  }

  private allocateResources(tasks: Task[], constraints: Record<string, any>): ResourceAllocation {
    const securityTasks = tasks.filter(t => t.name.includes('security')).length;
    const logisticsTasks = tasks.filter(t => t.name.includes('logistics')).length;
    const operationsTasks = tasks.filter(t => t.name.includes('operations')).length;

    return {
      personnel: {
        staff: operationsTasks * 5 + 20,
        volunteers: securityTasks * 3 + logisticsTasks * 2 + 50,
        specialists: ['security-chief', 'ops-manager', 'logistics-coordinator'],
      },
      equipment: {
        vehicles: ['buses', 'trucks', 'emergency-vehicles'],
        devices: ['communication-devices', 'monitoring-equipment', 'computers'],
        tools: ['access-control', 'barriers', 'equipment-inventory'],
      },
      budget: {
        total: constraints.budget || 1000000,
        allocated: (constraints.budget || 1000000) * 0.8,
        contingency: (constraints.budget || 1000000) * 0.2,
      },
    };
  }

  private planContingencies(objectives: string[], constraints: Record<string, any>): Contingency[] {
    return [
      { trigger: 'key-personnel-unavailable', response: 'activate-backup-team', probability: 0.3 },
      { trigger: 'equipment-failure', response: 'deploy-redundancy', probability: 0.2 },
      { trigger: 'security-incident', response: 'escalate-security-level', probability: 0.15 },
      { trigger: 'severe-weather', response: 'activate-weather-protocol', probability: 0.1 },
      { trigger: 'capacity-exceeded', response: 'manage-crowd-flow', probability: 0.25 },
    ];
  }

  // Schedule tasks across timeline
  async scheduleExecutionPlan(plan: Plan): Promise<Schedule[]> {
    const schedules: Schedule[] = [];

    // Topological sort for task dependencies
    const sortedTasks = this.topologicalSort(plan.tasks);

    let currentTime = plan.timeline.start;

    for (const task of sortedTasks) {
      const schedule: Schedule = {
        id: this.generateId(),
        taskId: task.id,
        assignee: task.assignee || 'system',
        startTime: currentTime,
        endTime: currentTime + task.duration * 1000,
        status: 'scheduled',
      };

      schedules.push(schedule);
      this.schedules.push(schedule);

      currentTime += task.duration * 1000;

      // Add buffer time
      currentTime += 300000; // 5 minute buffer
    }

    return schedules;
  }

  private topologicalSort(tasks: Task[]): Task[] {
    const sorted: Task[] = [];
    const visited = new Set<string>();
    const visiting = new Set<string>();

    const visit = (taskId: string) => {
      if (visited.has(taskId)) return;
      if (visiting.has(taskId)) throw new Error('Circular dependency detected');

      visiting.add(taskId);

      const task = tasks.find(t => t.id === taskId);
      if (task) {
        for (const dep of task.dependencies) {
          visit(dep);
        }

        visited.add(taskId);
        visiting.delete(taskId);
        sorted.push(task);
      }
    };

    for (const task of tasks) {
      visit(task.id);
    }

    return sorted;
  }

  // Monitor plan execution
  async monitorExecution(planId: string): Promise<{
    progress: number;
    status: string;
    issues: string[];
    recommendations: string[];
  }> {
    const plan = this.plans.get(planId);
    if (!plan) return { progress: 0, status: 'not-found', issues: [], recommendations: [] };

    const completedTasks = plan.tasks.filter(t => t.status === 'completed').length;
    const progress = (completedTasks / plan.tasks.length) * 100;

    const issues: string[] = [];
    const recommendations: string[] = [];

    // Check for delays
    const delayedSchedules = this.schedules.filter(s => {
      return s.status === 'in-progress' && s.endTime < Date.now();
    });

    if (delayedSchedules.length > 0) {
      issues.push(`${delayedSchedules.length} tasks running behind schedule`);
      recommendations.push('Allocate additional resources to critical path');
    }

    // Check for failures
    const failedTasks = plan.tasks.filter(t => t.status === 'failed');
    if (failedTasks.length > 0) {
      issues.push(`${failedTasks.length} tasks failed`);
      recommendations.push('Activate contingency plans');
    }

    return {
      progress,
      status: progress === 100 ? 'completed' : 'in-progress',
      issues,
      recommendations,
    };
  }

  private generateId(): string {
    return `plan_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}

export const planningEngine = new PlanningEngine();
