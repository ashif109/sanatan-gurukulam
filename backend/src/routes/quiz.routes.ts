import { Router } from 'express';
import { createQuiz, addQuestion, getQuiz } from '../controllers/quiz.controller';
import { authenticate, requireRole } from '../middleware/auth.middleware';

export const quizRoutes = Router();

quizRoutes.get('/:id', authenticate, getQuiz);

// Protected routes (Gurus and Admins)
quizRoutes.post('/', authenticate, requireRole(['GURU', 'ADMIN', 'SUPER_ADMIN']), createQuiz);
quizRoutes.post('/question', authenticate, requireRole(['GURU', 'ADMIN', 'SUPER_ADMIN']), addQuestion);
