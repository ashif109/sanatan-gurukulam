import { Request, Response } from 'express';
import { db } from '../db';
import { AuthRequest } from '../middleware/auth.middleware';
import crypto from 'crypto';

export const generateCertificate = async (req: AuthRequest, res: Response) => {
  try {
    const { enrollmentId } = req.body;
    
    const enrollment = await db.enrollment.findUnique({ 
      where: { id: enrollmentId as string },
      include: { course: true, student: true }
    });

    if (!enrollment || enrollment.studentId !== req.user!.id) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    if (enrollment.progressPercentage < 100) {
      return res.status(400).json({ error: 'Course not fully completed' });
    }

    if (enrollment.certificateGenerated) {
      const existingCert = await db.certificate.findFirst({ where: { enrollmentId } });
      return res.json({ message: 'Certificate already generated', certificate: existingCert });
    }

    const certificateNumber = `SG-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    const verificationUrl = `https://sanatangurukulam.com/verify/${certificateNumber}`;

    const certificate = await db.certificate.create({
      data: {
        enrollmentId: enrollmentId as string,
        certificateNumber,
        verificationUrl,
        isVerified: true
      }
    });

    await db.enrollment.update({
      where: { id: enrollmentId as string },
      data: { certificateGenerated: true, certificateUrl: verificationUrl }
    });

    res.status(201).json({ message: 'Certificate generated successfully', certificate });
  } catch (error: any) {
    console.error('Certificate Generation Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const verifyCertificate = async (req: Request, res: Response) => {
  try {
    const { number } = req.params;
    
    const certificate = await db.certificate.findUnique({
      where: { certificateNumber: number as string },
      include: {
        enrollment: {
          include: {
            student: { select: { fullName: true } },
            course: { select: { title: true } }
          }
        }
      }
    });

    if (!certificate) {
      return res.status(404).json({ error: 'Invalid certificate number' });
    }

    res.json({ valid: true, certificate });
  } catch (error: any) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
