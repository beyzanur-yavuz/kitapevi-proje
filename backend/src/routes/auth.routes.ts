import { Router } from 'express';
import { login, register } from '../controllers/auth.controller';

const router = Router();

// POST /api/login
router.post('/login', login);

// POST /api/register
router.post('/register', register);

export default router;
