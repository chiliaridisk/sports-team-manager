import {Request ,Response} from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { matchService } from '../services/matchService';
import { HttpError } from '../services/authService';
import { error } from 'node:console';
import { create } from 'node:domain';


//aswner client read if we have an error
const handleError = (error: unknown , res: Response) => {
    if (error instanceof HttpError) {
        return res.status(error.statusCode).json({message: error.message});
    }
    console.error(error);
    return res.status(500).json({message: 'Iterval server Error'});
};

export const matchController ={
    getAll: async (req: Request, res: Response) => {
        try {
            const matches = await matchService.getAll();
            return res.status(200).json(matches);
        }catch(error) {
            return handleError(error ,res);
        }
    },

    getById: async (req: Request, res: Response) => {
        try {
            const match = await matchService.getById(String(req.params.id));
            return res.status(200).json(match);
        } catch (error) {
            return handleError(error , res);
        }
    },

   
  // ΔΗΜΙΟΥΡΓΙΑ: στοιχεία από το body, ο admin από το token
  create: async (req: AuthRequest, res: Response) => {
    try {
      const { opponent, date, location } = req.body;

      if (!opponent || !date || !location) {
        return res.status(400).json({ message: 'opponent, date and location are required' });
      }

      const match = await matchService.create(req.body, req.user!.id);
      return res.status(201).json(match);
    } catch (error) {
      return handleError(error, res);
    }
  },

  // ΑΛΛΑΓΗ (εδώ μπαίνει και το σκορ)
  update: async (req: Request, res: Response) => {
    try {
      const match = await matchService.update(String(req.params.id), req.body);
      return res.status(200).json(match);
    } catch (error) {
      return handleError(error, res);
    }
  },

  // ΔΙΑΓΡΑΦΗ
  delete: async (req: Request, res: Response) => {
    try {
      await matchService.delete(String(req.params.id));
      return res.status(200).json({ message: 'Match deleted' });
    } catch (error) {
      return handleError(error, res);
    }
  },
};