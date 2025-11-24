import { Router } from 'express';
import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTasksByUser,
  updateTaskStatus
} from '../controllers/task.controller';

const router = Router();

router.post('/', createTask);
router.get('/', getTasks);
router.get('/:id', getTaskById);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);
router.get('/user/:userId', getTasksByUser);
router.put('/:id/status', updateTaskStatus);

export default router;
