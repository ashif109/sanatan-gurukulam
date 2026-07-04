import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

export const app = express();

// Security and Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Basic health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Sanatan Gurukulam API is running' });
});

import { authRoutes } from './routes/auth.routes';
import { courseRoutes } from './routes/course.routes';
import { reviewRoutes } from './routes/review.routes';
import { mediaRoutes } from './routes/media.routes';
import { quizRoutes } from './routes/quiz.routes';
import { enrollmentRoutes } from './routes/enrollment.routes';
import { certificateRoutes } from './routes/certificate.routes';
import { paymentRoutes } from './routes/payment.routes';
import { subscriptionRoutes } from './routes/subscription.routes';
import { dashboardRoutes } from './routes/dashboard.routes';

// API routes mounted here
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/courses', courseRoutes);
app.use('/api/v1/review', reviewRoutes);
app.use('/api/v1/media', mediaRoutes);
app.use('/api/v1/quizzes', quizRoutes);
app.use('/api/v1/enrollments', enrollmentRoutes);
app.use('/api/v1/certificates', certificateRoutes);
app.use('/api/v1/payments', paymentRoutes);
app.use('/api/v1/subscriptions', subscriptionRoutes);
app.use('/api/v1/dashboards', dashboardRoutes);

app.use((req, res, next) => {
  res.status(404).json({ error: 'Not Found' });
});

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});
