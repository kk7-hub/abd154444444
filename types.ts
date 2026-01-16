
export enum TaskPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export enum TaskStatus {
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE',
  ARCHIVED = 'ARCHIVED'
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate?: string;
  projectId?: string;
  estimatedTime?: number; // minutes
  actualTime?: number; // minutes
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'ACTIVE' | 'ON_HOLD' | 'COMPLETED';
  progress: number;
  tasks: string[]; // Task IDs
}

export interface Habit {
  id: string;
  name: string;
  frequency: 'DAILY' | 'WEEKLY';
  streak: number;
  history: Record<string, boolean>; // date string -> completed
}

export interface OKR {
  id: string;
  objective: string;
  keyResults: {
    id: string;
    text: string;
    target: number;
    current: number;
  }[];
  period: 'Q1' | 'Q2' | 'Q3' | 'Q4' | 'Yearly';
}

export interface EnergyLog {
  time: string;
  level: number; // 1-10
}
