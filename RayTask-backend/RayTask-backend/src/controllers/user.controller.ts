import { Request, Response } from 'express';
import { readJSON, writeJSON, getUsersFile } from '../utils/db';
import { User } from '../models/types';

export const createUser = (req: Request, res: Response) => {
  const usersFile = getUsersFile();
  const users: User[] = readJSON(usersFile);
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ message: 'name and email required' });
  const id = users.length ? Math.max(...users.map(u => u.id)) + 1 : 1;
  const user: User = { id, name, email };
  users.push(user);
  writeJSON(usersFile, users);
  res.status(201).json(user);
};

export const getUsers = (_req: Request, res: Response) => {
  const users: User[] = readJSON(getUsersFile());
  res.json(users);
};

export const getUserById = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const users: User[] = readJSON(getUsersFile());
  const user = users.find(u => u.id === id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
};
