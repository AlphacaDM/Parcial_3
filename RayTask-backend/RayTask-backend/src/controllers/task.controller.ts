import { Request, Response } from 'express';
import { readJSON, writeJSON, getTasksFile } from '../utils/db';
import { Task } from '../models/types';

export const createTask = (req: Request, res: Response) => {
  const tasksFile = getTasksFile();
  const tasks: Task[] = readJSON(tasksFile);
  const { title, description, userId } = req.body;
  if (!title) return res.status(400).json({ message: 'title required' });
  const id = tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
  const task: Task = { id, title, description, status: 'todo', userId: userId ?? null };
  tasks.push(task);
  writeJSON(tasksFile, tasks);
  res.status(201).json(task);
};

export const getTasks = (_req: Request, res: Response) => {
  const tasks: Task[] = readJSON(getTasksFile());
  res.json(tasks);
};

export const getTaskById = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const tasks: Task[] = readJSON(getTasksFile());
  const task = tasks.find(t => t.id === id);
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json(task);
};

export const updateTask = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const tasksFile = getTasksFile();
  const tasks: Task[] = readJSON(tasksFile);
  const idx = tasks.findIndex(t => t.id === id);
  if (idx === -1) return res.status(404).json({ message: 'Task not found' });
  const updated = { ...tasks[idx], ...req.body };
  tasks[idx] = updated;
  writeJSON(tasksFile, tasks);
  res.json(updated);
};

export const deleteTask = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const tasksFile = getTasksFile();
  const tasks: Task[] = readJSON(tasksFile);
  const idx = tasks.findIndex(t => t.id === id);
  if (idx === -1) return res.status(404).json({ message: 'Task not found' });
  const removed = tasks.splice(idx, 1)[0];
  writeJSON(tasksFile, tasks);
  res.json(removed);
};

export const getTasksByUser = (req: Request, res: Response) => {
  const userId = Number(req.params.userId);
  const tasks: Task[] = readJSON(getTasksFile());
  const filtered = tasks.filter(t => t.userId === userId);
  res.json(filtered);
};

export const updateTaskStatus = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { status } = req.body;
  if (!status || !['todo','doing','done'].includes(status)) {
    return res.status(400).json({ message: 'status must be one of todo, doing, done' });
  }
  const tasksFile = getTasksFile();
  const tasks: Task[] = readJSON(tasksFile);
  const idx = tasks.findIndex(t => t.id === id);
  if (idx === -1) return res.status(404).json({ message: 'Task not found' });
  tasks[idx].status = status;
  writeJSON(tasksFile, tasks);
  res.json(tasks[idx]);
};
