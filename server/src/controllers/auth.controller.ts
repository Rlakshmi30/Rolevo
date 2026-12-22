import { Request, Response } from 'express';

import * as authService from '../services/auth.service';
import {
    registerSchema,
    loginSchema
} from '../validators/auth.validator';
function handleError(err: unknown, res: Response){
    if ( err instanceof authService.AuthError) {
        return res.status(err.status).json({
            success: false,
            message: err.message
        });
    }
    if ( 
        typeof err == 'object' &&
         err !== null &&
         'code' in err && 
         err.code === '23505'
    ) {
        return res.status(409).json({
            success: false,
            message: 'Email already registered'
        });
    }
    console.error(err);
     return res.status(500).json({
        success: false,
        message: 'Internal server error'
     });
}
export async function register(req: Request, res: Response) {
    try {
        const parsed = registerSchema.safeParse(req.body);

        if (!parsed.success) {
            return res.status(400).json({
                success: false,
                error: parsed.error.issues
            });
        }
        const { email, password, role } = parsed.data;
        const user = await authService.register(
            email,
            password,
            role,
        );
        return res.status(201).json({
            success: true,
            message: 'Registration successful',
            user
        });
    } catch (err) {
        return handleError(err, res);
    }
}
export async function login(req: Request, res: Response) {
    try {
        const parsed = loginSchema.safeParse(req.body);

        if(!parsed.success) {
            return res.status(400).json({
                success: false,
                errors: parsed.error.issues
            });
        }
        const { email, password } = parsed.data;

        const result = await authService.login(
            email,
            password
        );
        return res.status(200).json({
            success:true,
            message: 'Login successful',
            ...result
        });
    } catch (err) {
        return handleError(err, res);
    }
}
