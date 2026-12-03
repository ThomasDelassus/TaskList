export interface Task {
  id: number;
  title: string;
  done: boolean;
}

export interface TaskRequest {
  title: string;
  done: boolean;
}