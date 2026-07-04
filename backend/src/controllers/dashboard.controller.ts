import { Request, Response } from 'express';
import { db } from '../db';
import { AuthRequest } from '../middleware/auth.middleware';

export const getStudentDashboard = async (req: AuthRequest, res: Response) => {
  try {
    const studentId = req.user!.id;

    const enrollments = await db.enrollment.findMany({
      where: { studentId },
      include: {
        course: { select: { title: true, slug: true, thumbnailUrl: true } },
        lessonProgress: { select: { status: true } }
      }
    });

    const activeSubscriptions = await db.subscription.findMany({
      where: { userId: studentId, status: 'ACTIVE' }
    });

    res.json({
      enrollments,
      activeSubscriptions,
      stats: {
        totalEnrolled: enrollments.length,
        completedCourses: enrollments.filter(e => e.progressPercentage === 100).length
      }
    });
  } catch (error: any) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getAdminDashboard = async (req: AuthRequest, res: Response) => {
  try {
    if (req.user?.role !== 'ADMIN' && req.user?.role !== 'SUPER_ADMIN') {
      return res.status(403).json({ error: 'Forbidden' });
    }

    const [totalUsers, totalCourses, totalRevenue] = await Promise.all([
      db.user.count(),
      db.course.count(),
      db.order.aggregate({ _sum: { totalAmount: true }, where: { paymentStatus: 'COMPLETED' } })
    ]);

    const recentUsers = await db.user.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      select: { id: true, fullName: true, email: true, createdAt: true }
    });

    res.json({
      stats: {
        totalUsers,
        totalCourses,
        totalRevenue: totalRevenue._sum.totalAmount || 0
      },
      recentUsers
    });
  } catch (error: any) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
