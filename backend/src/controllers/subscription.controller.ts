import { Request, Response } from 'express';
import { db } from '../db';
import { AuthRequest } from '../middleware/auth.middleware';

export const createSubscription = async (req: AuthRequest, res: Response) => {
  try {
    const { plan, price, currency } = req.body;
    
    // Check for existing active subscription
    const existing = await db.subscription.findFirst({
      where: { userId: req.user!.id, status: 'ACTIVE' }
    });

    if (existing) {
      return res.status(400).json({ error: 'You already have an active subscription' });
    }

    const start = new Date();
    const end = new Date();
    end.setMonth(end.getMonth() + (plan === 'ANNUAL' ? 12 : 1));

    const subscription = await db.subscription.create({
      data: {
        userId: req.user!.id,
        plan,
        price,
        currency: currency || 'INR',
        status: 'ACTIVE',
        currentPeriodStart: start,
        currentPeriodEnd: end,
      }
    });

    res.status(201).json({ message: 'Subscription created', subscription });
  } catch (error: any) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const cancelSubscription = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    
    const subscription = await db.subscription.findUnique({ where: { id: id as string } });
    
    if (!subscription || subscription.userId !== req.user!.id) {
      return res.status(404).json({ error: 'Subscription not found' });
    }

    const updated = await db.subscription.update({
      where: { id: id as string },
      data: { status: 'CANCELLED' }
    });

    res.json({ message: 'Subscription cancelled', subscription: updated });
  } catch (error: any) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
