import { Router } from 'express';
import { enrollInCourse, updateProgress } from '../controllers/enrollment.controller';
import { authenticate } from '../middleware/auth.middleware';

export const enrollmentRoutes = Router();

// Protected routes (Students and all authenticated users)
enrollmentRoutes.use(authenticate);

enrollmentRoutes.post('/course/:id', enrollInCourse);
enrollmentRoutes.put('/:id/progress', updateProgress);
