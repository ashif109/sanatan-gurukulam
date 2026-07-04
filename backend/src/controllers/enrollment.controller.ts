import { Request, Response } from 'express';
import { db } from '../db';
import { AuthRequest } from '../middleware/auth.middleware';
import { z } from 'zod';

const progressSchema = z.object({
  lessonId: z.string().uuid(),
  status: z.enum(['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED']),
  timeSpentSeconds: z.number().optional(),
});

export const enrollInCourse = async (req: AuthRequest, res: Response) => {
  try {
    const { id: courseId } = req.params;
    const studentId = req.user!.id;

    // In a real app, verify payment or free status here
    const enrollment = await db.enrollment.create({
      data: {
        courseId: courseId as string,
        studentId,
        status: 'ACTIVE'
      }
    });

    res.status(201).json({ message: 'Enrolled successfully', enrollment });
  } catch (error: any) {
    if (error.code === 'P2002') {
      return res.status(400).json({ error: 'Already enrolled in this course' });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateProgress = async (req: AuthRequest, res: Response) => {
  try {
    const { id: enrollmentId } = req.params;
    const validatedData = progressSchema.parse(req.body);
    
    // Verify enrollment belongs to user
    const enrollment = await db.enrollment.findUnique({ where: { id: enrollmentId as string } });
    if (!enrollment || enrollment.studentId !== req.user!.id) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    const progress = await db.lessonProgress.upsert({
      where: {
        enrollmentId_lessonId: {
          enrollmentId: enrollmentId as string,
          lessonId: validatedData.lessonId
        }
      },
      update: {
        status: validatedData.status,
        timeSpentSeconds: { increment: validatedData.timeSpentSeconds || 0 },
        lastAccessedAt: new Date(),
        completedAt: validatedData.status === 'COMPLETED' ? new Date() : null
      },
      create: {
        enrollmentId: enrollmentId as string,
        lessonId: validatedData.lessonId,
        status: validatedData.status,
        timeSpentSeconds: validatedData.timeSpentSeconds || 0,
        lastAccessedAt: new Date(),
        completedAt: validatedData.status === 'COMPLETED' ? new Date() : null
      }
    });

    res.json({ message: 'Progress updated', progress });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: (error as any).errors });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
};
