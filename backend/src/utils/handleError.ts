import { Response } from "express";
import { HttpError } from "../services/authService";

export const handleError = (error: unknown, res: Response) => {
    if (error instanceof HttpError) {
        return res.status(error.statusCode).json({message: error.message});
    }
    console.error(error);
    return res.status(500).json({message: 'Internal Server Error'});
};