import { Router } from 'express';
import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
  getTodoStats,
} from '../controllers/todoController';
import { protect } from '../middlewares/authMiddleware';

const router = Router();

router.get('/stats', protect, getTodoStats);
router.route('/').get(protect, getTodos).post(protect, createTodo);
router
  .route('/:id')
  .put(protect, updateTodo)
  .delete(protect, deleteTodo);

export default router;
