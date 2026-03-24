import { Router } from 'express';
import {
  registerUser,
  authUser,
  getUserProfile,
} from '../controllers/userController';
import { protect } from '../middlewares/authMiddleware';

const router = Router();

router.post('/', registerUser);
router.post('/login', authUser);
router.get('/profile', protect, getUserProfile);

export default router;
