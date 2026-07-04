import { Router } from 'express';
import { getStudentDashboard, getAdminDashboard } from '../controllers/dashboard.controller';
import { authenticate, requireRole } from '../middleware/auth.middleware';

export const dashboardRoutes = Router();

dashboardRoutes.use(authenticate);

dashboardRoutes.get('/student', getStudentDashboard);
dashboardRoutes.get('/admin', requireRole(['ADMIN', 'SUPER_ADMIN']), getAdminDashboard);
