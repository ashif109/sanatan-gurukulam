import { Router } from 'express';
import { getUploadPresignedUrl } from '../controllers/media.controller';
import { authenticate, requireRole } from '../middleware/auth.middleware';

export const mediaRoutes = Router();

// Protected routes (Gurus and Admins)
mediaRoutes.post('/presigned-url', authenticate, requireRole(['GURU', 'ADMIN', 'SUPER_ADMIN']), getUploadPresignedUrl);
