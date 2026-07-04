import { Router } from 'express';
import { createOrder, processPaymentMock } from '../controllers/payment.controller';
import { authenticate } from '../middleware/auth.middleware';

export const paymentRoutes = Router();

paymentRoutes.use(authenticate);

paymentRoutes.post('/orders', createOrder);
paymentRoutes.post('/orders/:id/pay', processPaymentMock);
