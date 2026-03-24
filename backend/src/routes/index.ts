import { Router, Request, Response } from 'express';
import userRoutes from './userRoutes';
import todoRoutes from './todoRoutes';

const router = Router();

router.use('/users', userRoutes);
router.use('/todos', todoRoutes);

// Sample route
router.get('/status', (req: Request, res: Response) => {
  res.json({ message: 'API is working' });
});

export default router;
