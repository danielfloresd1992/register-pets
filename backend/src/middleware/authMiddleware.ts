import { Request, Response, NextFunction } from 'express';

export const protect = (req: Request, res: Response, next: NextFunction) => {
  if ((req as any).session?.user) {
    return next();
  }
  return res.status(401).json({ error: 'Not authenticated' });
};
