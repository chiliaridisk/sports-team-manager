import {Response} from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import {playerStatService} from '../services/playerStatService';
import {HttpError} from '../services/authService';

const handleError = (error: unknown, res: Response) => {
    if (error instanceof HttpError) {
        return res.status(error.statusCode).json ({message: error.message});
    }
    console.error(error);
    return res.status(500).json({message: 'Internal Server Error'});
};

export const playerStatController = {
  // ΣΤΑΤΙΣΤΙΚΑ ΠΑΙΚΤΗ: playerId από το URL, ποιος ρωτάει από το token
  getByPlayer: async (req: AuthRequest, res: Response) => {
    try {
      const stats = await playerStatService.getByPlayer(String(req.params.playerId), req.user!);
      return res.status(200).json(stats);
    } catch (error) {
      return handleError(error, res);
    }
  },

  // ΜΕΣΟΙ ΟΡΟΙ ΠΑΙΚΤΗ
  getAverages: async (req: AuthRequest, res: Response) => {
    try {
      const averages = await playerStatService.getAverages(String(req.params.playerId), req.user!);
      return res.status(200).json(averages);
    } catch (error) {
      return handleError(error, res);
    }
  },

  // ΣΤΑΤΙΣΤΙΚΑ ΑΓΩΝΑ (box score)
  getByMatch: async (req: AuthRequest, res: Response) => {
    try {
      const stats = await playerStatService.getByMatch(String(req.params.matchId));
      return res.status(200).json(stats);
    } catch (error) {
      return handleError(error, res);
    }
  },

  // ΔΗΜΙΟΥΡΓΙΑ: στοιχεία από το body, ο admin από το token
  create: async (req: AuthRequest, res: Response) => {
    try {
      const { player, match } = req.body;

      if (!player || !match) {
        return res.status(400).json({ message: 'player and match are required' });
      }

      const stat = await playerStatService.create(req.body, req.user!.id);
      return res.status(201).json(stat);
    } catch (error) {
      return handleError(error, res);
    }
  },

  // ΑΛΛΑΓΗ
  update: async (req: AuthRequest, res: Response) => {
    try {
      const stat = await playerStatService.update(String(req.params.id), req.body);
      return res.status(200).json(stat);
    } catch (error) {
      return handleError(error, res);
    }
  },

  // ΔΙΑΓΡΑΦΗ
  delete: async (req: AuthRequest, res: Response) => {
    try {
      await playerStatService.delete(String(req.params.id));
      return res.status(200).json({ message: 'Stat deleted' });
    } catch (error) {
      return handleError(error, res);
    }
  },
};