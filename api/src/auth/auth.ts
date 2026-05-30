import { Router, Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';



const JWT_SECRET = 'spa-rest-demo-secret';

export const DEMO_TOKEN = jwt.sign({ app: 'spa-rest-demo' }, JWT_SECRET, { expiresIn: '7d' });

export function verifyToken(req: Request, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;

  if (!header?.startsWith('Bearer ')) {
    res.status(401).json({ success: false, message: 'Missing token', data: null });
    return;
  }

  try {
    jwt.verify(header.slice(7), JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ success: false, message: 'Invalid token', data: null });
  }
}

export const authRouter = Router();
authRouter.get('/token', (_req: Request, res: Response) => {
  res.json({ success: true, message: 'OK', data: { token: DEMO_TOKEN } });
});
