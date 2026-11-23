import 'dotenv/config';
import express, { Request, Response } from 'express';
import cors from 'cors';
import { connectDB } from './config/db';
import authRoutes from './routes/authRoutes';
import playerRoutes from './routes/playerRoutes';
import trainingRoutes from './routes/trainingRoutes';
import taskRoutes from './routes/taskRoutes';
import matchRoutes from './routes/matchRoutes';
import playerStatRoutes from './routes/playerStatRoutes';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger';

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/trainings', trainingRoutes);
app.use('/api/players', playerRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/matches', matchRoutes);
app.use('/api/stats', playerStatRoutes);
app.use('/api-docs' , swaggerUi.serve , swaggerUi.setup(swaggerSpec));

app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Sports Team Manager API is running' });
});

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Database connection failed:', error.message);
    process.exit(1);
  });