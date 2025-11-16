export type ETaskState = 'ACTIVE' | 'COMPLETED' | 'DELETED';

export interface TaskModel {
  id: number;
  userId: number;
  title: string;
  description: string;
  taskState: ETaskState;
  createdAt: string;
  updatedAt: string;
}
