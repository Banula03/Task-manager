import { Router } from 'express';
import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from '../controllers/todoController';
import { protect } from '../middlewares/authMiddleware';

const router = Router();

router.route('/').get(protect, getTodos).post(protect, createTodo);
router
  .route('/:id')
  .put(protect, updateTodo)
  .delete(protect, deleteTodo);

export default router;
