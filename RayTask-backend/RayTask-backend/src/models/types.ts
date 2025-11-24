export type User = {
  id: number;
  name: string;
  email: string;
};

export type Task = {
  id: number;
  title: string;
  description?: string;
  status: 'todo' | 'doing' | 'done';
  userId?: number | null;
};
