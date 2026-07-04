import { Router } from 'express';
import { createCourse, getCourses, getCourseById } from '../controllers/course.controller';
import { authenticate, requireRole } from '../middleware/auth.middleware';

export const courseRoutes = Router();

// Public routes
courseRoutes.get('/', getCourses);
courseRoutes.get('/:id', getCourseById);

// Protected routes (Gurus and Admins)
courseRoutes.post('/', authenticate, requireRole(['GURU', 'ADMIN', 'SUPER_ADMIN']), createCourse);
