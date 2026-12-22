import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

import {
    findUserByEmail,
    createUser
} from '../repositories/auth.repository';
 
export class AuthError extends Error {
    constructor(
        message: string,
        public status: number
    ) {
        super(message);
    }
}

export async function register(
    email: string,
    password: string,
    role: 'student' | 'recruiter'
) {
    const existingUser = await findUserByEmail(email);

    if (existingUser) {
        throw new AuthError('Email already registered', 409);
    }
    if (Buffer.byteLength(password, 'utf8') > 72) {
        throw new AuthError('Password is too long', 400);
    }
    const passwordHash = await bcrypt.hash(password, 12);

    const user = await createUser(
        email,
        passwordHash,
        role
    );
    return user;
}

    export async function login(
        email: string,
        password: string,
    ) {
        const user = await findUserByEmail(email);

        if (!user) {
            throw new AuthError('Invalid credentials', 401);
        }

        const isValid = await bcrypt.compare(
            password,
            user.password_hash
        );
        if (!isValid) {
            throw new AuthError('Invalid credentials', 401)
        }
        const secret = process.env.JWT_SECRET;

        if (!secret) {
            throw new Error('JWT_SECRET is missing');
        } 
        const token = jwt.sign(
            {
                userId: user.id,
                role: user.role
            },
            secret,
            {
                expiresIn: '1h',
                algorithm: 'HS256'
            }
        );
         return {
            token,
            user: {
                id: user.id,
                email: user.email,
                role: user.role
            }
         };
    }
