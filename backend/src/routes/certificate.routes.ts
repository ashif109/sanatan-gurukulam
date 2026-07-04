import { Router } from 'express';
import { generateCertificate, verifyCertificate } from '../controllers/certificate.controller';
import { authenticate } from '../middleware/auth.middleware';

export const certificateRoutes = Router();

// Public route for verification
certificateRoutes.get('/verify/:number', verifyCertificate);

// Protected routes (Students)
certificateRoutes.post('/generate', authenticate, generateCertificate);
