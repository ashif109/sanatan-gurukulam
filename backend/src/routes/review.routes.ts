import { Router } from 'express';
import { getReviewQueue, submitReview } from '../controllers/review.controller';
import { authenticate, requireRole } from '../middleware/auth.middleware';

export const reviewRoutes = Router();

// Protected routes (Reviewers and Admins)
reviewRoutes.use(authenticate, requireRole(['REVIEWER', 'ADMIN', 'SUPER_ADMIN']));

reviewRoutes.get('/queue', getReviewQueue);
reviewRoutes.put('/:id', submitReview);
