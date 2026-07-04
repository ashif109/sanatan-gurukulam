import { Request, Response } from 'express';
import { db } from '../db';
import { z } from 'zod';
import { AuthRequest } from '../middleware/auth.middleware';

const quizSchema = z.object({
  title: z.string().min(3),
  lessonId: z.string().uuid(),
  timeLimitMinutes: z.number().optional(),
  passingScore: z.number().min(0).max(100).optional(),
});

const questionSchema = z.object({
  quizId: z.string().uuid(),
  type: z.enum(['MULTIPLE_CHOICE', 'TRUE_FALSE']),
  question: z.string(),
  options: z.any(),
  correctAnswer: z.string(),
  points: z.number().default(1),
  position: z.number()
});

export const createQuiz = async (req: AuthRequest, res: Response) => {
  try {
    const validatedData = quizSchema.parse(req.body);
    
    // Check if user is GURU or ADMIN
    if (req.user?.role !== 'GURU' && req.user?.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Forbidden' });
    }

    const quiz = await db.quiz.create({
      data: validatedData
    });

    res.status(201).json({ message: 'Quiz created successfully', quiz });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: (error as any).errors });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const addQuestion = async (req: AuthRequest, res: Response) => {
  try {
    const validatedData = questionSchema.parse(req.body);
    
    if (req.user?.role !== 'GURU' && req.user?.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Forbidden' });
    }

    const question = await db.quizQuestion.create({
      data: validatedData
    });

    res.status(201).json({ message: 'Question added successfully', question });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: (error as any).errors });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getQuiz = async (req: Request, res: Response) => {
  try {
    const quiz = await db.quiz.findUnique({
      where: { id: (req.params.id as string) },
      include: {
        questions: {
          orderBy: { position: 'asc' },
          select: {
            id: true,
            type: true,
            question: true,
            options: true,
            points: true,
            position: true
            // Correct answer is hidden from students
          }
        }
      }
    });

    if (!quiz) return res.status(404).json({ error: 'Quiz not found' });
    res.json(quiz);
  } catch (error: any) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
