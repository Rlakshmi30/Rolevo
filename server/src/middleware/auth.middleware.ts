import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { userInfo } from 'node:os';
export interface AuthRequest extends Request {
     user?: {
        userId: string;
        role: 'student' | 'recruiter';
     };
}

export function authenticate(
    req: AuthRequest,
    res: Response,
    next: NextFunction
) {
    const authHeader = req.headers.authorization;
    
    if (!authHeader?.startsWith('Bearer')) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required'
        });
    }
    const token = authHeader.split(' ')[1];
    const secret = process.env.JWT_SECRET;

    if (!secret) {
        return res.status(500).json({
            success: false,
            message: 'Server configuration error'
        });
    }
    try {
         const decoded = jwt.verify(token, secret, {
            algorithms: ['HS256'] 
         });
         if (
            typeof decoded !== 'object' ||
            typeof decoded.userId !== 'string' ||
            !['student', 'recruiter'].includes(decoded.role)
         ) {
            return res.status(401).json({
                success: false,
                message: 'Invalid token'
            });
         }
         req.user = {
            userId: decoded.userId,
            role: decoded.role
         };
         next();
    } catch {
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired token'
        });
    }
}
export function authorize(
    ...roles: ('student' | 'recruiter')[]
) {
    return (
        req: AuthRequest,
        res: Response,
        next: NextFunction
    ) => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required'
            });
        }
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });
        }
        next();
    };
}