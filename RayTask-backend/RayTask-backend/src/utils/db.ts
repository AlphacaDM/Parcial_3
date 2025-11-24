import fs from 'fs';
import path from 'path';

const usersPath = path.join(__dirname, '..', 'data', 'users.json');
const tasksPath = path.join(__dirname, '..', 'data', 'tasks.json');

export function readJSON(filePath: string) {
  if (!fs.existsSync(filePath)) return [];
  const raw = fs.readFileSync(filePath, 'utf8');
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function writeJSON(filePath: string, data: any) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

export function getUsersFile() {
  return usersPath;
}

export function getTasksFile() {
  return tasksPath;
}
