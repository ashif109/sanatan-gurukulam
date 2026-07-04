import { Request, Response } from 'express';
import { db } from '../db';
import { AuthRequest } from '../middleware/auth.middleware';
import crypto from 'crypto';

export const createOrder = async (req: AuthRequest, res: Response) => {
  try {
    const { items, totalAmount, currency } = req.body;
    
    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'Order items are required' });
    }

    const orderNumber = `ORD-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;

    // Create Order with Items
    const order = await db.order.create({
      data: {
        userId: req.user!.id,
        orderNumber,
        totalAmount,
        currency: currency || 'INR',
        paymentStatus: 'PENDING',
        items: {
          create: items.map((item: any) => ({
            itemType: item.itemType,
            itemId: item.itemId,
            price: item.price,
            discount: item.discount || 0,
            finalPrice: item.finalPrice
          }))
        }
      },
      include: { items: true }
    });

    res.status(201).json({ message: 'Order created', order });
  } catch (error: any) {
    console.error('Order Creation Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const processPaymentMock = async (req: AuthRequest, res: Response) => {
  try {
    const { id: orderId } = req.params;

    const order = await db.order.findUnique({ where: { id: orderId as string } });
    
    if (!order || order.userId !== req.user!.id) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Mock successful payment
    const updatedOrder = await db.order.update({
      where: { id: orderId as string },
      data: {
        paymentStatus: 'COMPLETED',
        paymentMethod: 'MOCK_GATEWAY',
        transactionId: `TXN-${crypto.randomBytes(6).toString('hex').toUpperCase()}`,
        paidAt: new Date()
      }
    });

    res.json({ message: 'Payment processed successfully', order: updatedOrder });
  } catch (error: any) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
