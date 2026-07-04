import { Request, Response } from 'express';
import { db } from '../db';
import { z } from 'zod';
import { AuthRequest } from '../middleware/auth.middleware';

const courseSchema = z.object({
  title: z.string().min(5),
  slug: z.string(),
  description: z.string().optional(),
  level: z.string(),
  category: z.string(),
  price: z.number().min(0),
});

export const createCourse = async (req: AuthRequest, res: Response) => {
  try {
    const validatedData = courseSchema.parse(req.body);
    
    // Check if user is GURU
    if (req.user?.role !== 'GURU' && req.user?.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Only Gurus and Admins can create courses' });
    }

    const course = await db.course.create({
      data: {
        ...validatedData,
        instructorId: req.user.id,
        status: 'DRAFT'
      }
    });

    res.status(201).json({
      message: 'Course created successfully',
      course
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: (error as any).errors });
    }
    console.error('Course Creation Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getCourses = async (req: Request, res: Response) => {
  try {
    const courses = await db.course.findMany({
      where: { status: 'PUBLISHED' },
      include: {
        instructor: {
          include: { user: { select: { fullName: true, profileImageUrl: true } } }
        }
      }
    });
    res.json(courses);
  } catch (error: any) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getCourseById = async (req: Request, res: Response) => {
  try {
    const course = await db.course.findUnique({
      where: { id: (req.params.id as string) },
      include: {
        instructor: {
          include: { user: { select: { fullName: true, profileImageUrl: true } } }
        },
        lessons: {
          orderBy: { position: 'asc' }
        }
      }
    });

    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }
    res.json(course);
  } catch (error: any) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
