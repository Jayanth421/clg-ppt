import { Request, Response } from 'express';
import { prisma } from '../server';
import { hashPassword, comparePassword, generateTokens, verifyRefreshToken } from '../utils/auth';
import { sendOTP } from '../services/email';

export const register = async (req: Request, res: Response) => {
    try {
        const { email, password, name, role, departmentId, semester } = req.body;

        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) return res.status(400).json({ message: 'User already exists' });

        const hashedPassword = await hashPassword(password);
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExpires = new Date(Date.now() + 10 * 60 * 1000);

        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                name,
                role: role || 'STUDENT',
                departmentId,
                semester: semester ? parseInt(semester) : null,
                otp,
                otpExpires,
            },
        });

        await sendOTP(email, otp);

        res.status(201).json({ message: 'User registered. Please verify OTP sent to email.' });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password, role } = req.body;
        const user = await prisma.user.findUnique({ where: { email } });

        if (!user || !(await comparePassword(password, user.password))) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        if (role && user.role !== role) {
            return res.status(403).json({ message: 'Role mismatch' });
        }

        const tokens = generateTokens(user.id, user.role);
        res.json({ user: { id: user.id, email: user.email, role: user.role, name: user.name }, ...tokens });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const verifyOTP = async (req: Request, res: Response) => {
    try {
        const { email, otp } = req.body;
        const user = await prisma.user.findUnique({ where: { email } });

        if (!user || user.otp !== otp || (user.otpExpires && user.otpExpires < new Date())) {
            return res.status(400).json({ message: 'Invalid or expired OTP' });
        }

        await prisma.user.update({
            where: { email },
            data: { otp: null, otpExpires: null },
        });

        res.json({ message: 'OTP verified successfully' });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const refreshToken = async (req: Request, res: Response) => {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(401).json({ message: 'Refresh token required' });

    try {
        const decoded = verifyRefreshToken(refreshToken);
        const tokens = generateTokens(decoded.userId, decoded.role);
        res.json(tokens);
    } catch (error) {
        res.status(401).json({ message: 'Invalid refresh token' });
    }
};
