import { Router } from 'express';
import { 
    register,
    login
} from '../controllers/auth.controller';
import { 
    authenticate,
    authorize,
    AuthRequest
} from '../middleware/auth.middleware';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', authenticate, (req: AuthRequest, res) => {
    res.json({
        success: true,
        user: req.user
    });
});
router.get(
    '/student',
    authenticate,
    authorize('student'),
    (req: AuthRequest, res) => {
        res.json({
            success: true,
            message: 'Student access granted'
        });
    }
);
router.get(
    '/recruiter',
    authenticate,
    authorize('recruiter'),
    (req: AuthRequest, res) => {
        res.json({
            success: true,
            message: 'Recruiter access granted'
        });
    }
);

export default router;