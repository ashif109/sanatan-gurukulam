import { Router } from 'express';
import { createSubscription, cancelSubscription } from '../controllers/subscription.controller';
import { authenticate } from '../middleware/auth.middleware';

export const subscriptionRoutes = Router();

subscriptionRoutes.use(authenticate);

subscriptionRoutes.post('/', createSubscription);
subscriptionRoutes.put('/:id/cancel', cancelSubscription);
