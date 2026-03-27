import { Router, Request, Response, NextFunction } from 'express';
import { AuthController } from '../controllers/authController';

const router = Router();
const authController = new AuthController();

// POST /auth/register - Registrar novo admin
router.post(
  '/register',
  (req: Request, res: Response, next: NextFunction) =>
    authController.register(req, res, next)
);

// POST /auth/login - Login de admin
router.post(
  '/login',
  (req: Request, res: Response, next: NextFunction) =>
    authController.login(req, res, next)
);

export default router;
