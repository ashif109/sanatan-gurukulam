import { Request, Response } from 'express';
import { db } from '../db';
import { z } from 'zod';
import { AuthRequest } from '../middleware/auth.middleware';

const reviewActionSchema = z.object({
  status: z.enum(['APPROVED', 'REJECTED']),
  qualityScore: z.number().min(0).max(10).optional(),
  feedback: z.string().optional(),
});

export const getReviewQueue = async (req: AuthRequest, res: Response) => {
  try {
    const queue = await db.contentReviewQueue.findMany({
      where: { status: 'PENDING' },
      include: {
        course: { select: { title: true, status: true, instructorId: true } },
        lesson: { select: { title: true, reviewStatus: true } }
      }
    });
    res.json(queue);
  } catch (error: any) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const submitReview = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const validatedData = reviewActionSchema.parse(req.body);
    
    if (req.user?.role !== 'REVIEWER' && req.user?.role !== 'ADMIN' && req.user?.role !== 'SUPER_ADMIN') {
      return res.status(403).json({ error: 'Only Reviewers and Admins can submit reviews' });
    }

    const reviewItem = await db.contentReviewQueue.findUnique({ where: { id: id as string } });
    if (!reviewItem) {
      return res.status(404).json({ error: 'Review item not found' });
    }

    const updatedReview = await db.contentReviewQueue.update({
      where: { id: id as string },
      data: {
        status: validatedData.status,
        qualityScore: validatedData.qualityScore,
        feedback: validatedData.feedback,
        reviewedAt: new Date(),
        assignedToId: req.user.id
      }
    });

    // Update parent entity (Course or Lesson)
    if (reviewItem.courseId) {
      await db.course.update({
        where: { id: reviewItem.courseId },
        data: {
          reviewStatus: validatedData.status,
          qualityScore: validatedData.qualityScore,
          rejectionReason: validatedData.status === 'REJECTED' ? validatedData.feedback : null,
          status: validatedData.status === 'APPROVED' ? 'PUBLISHED' : 'DRAFT'
        }
      });
    }

    res.json({ message: 'Review submitted successfully', review: updatedReview });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: (error as any).errors });
    }
    console.error('Review Submission Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
