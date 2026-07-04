import { Router } from 'express';
import { registerUser, loginUser } from '../controllers/auth.controller';
import { authenticate } from '../middleware/auth.middleware';

export const authRoutes = Router();

authRoutes.post('/register', registerUser);
authRoutes.post('/login', loginUser);

// Protected route example
authRoutes.get('/me', authenticate, (req, res) => {
  res.json({
    message: 'Profile data',
    user: (req as any).user
  });
});
