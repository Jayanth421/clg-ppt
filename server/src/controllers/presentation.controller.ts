import { Request, Response } from 'express';
import { prisma, io } from '../server';
import { AuthRequest } from '../middleware/auth';

export const uploadPresentation = async (req: AuthRequest, res: Response) => {
    try {
        const { title, description, subjectId } = req.body;
        const fileUrl = (req.file as any)?.path;

        if (!fileUrl) return res.status(400).json({ message: 'File is required' });

        const presentation = await prisma.presentation.create({
            data: {
                title,
                description,
                fileUrl,
                subjectId,
                uploaderId: req.user!.userId,
                status: 'PENDING',
            },
            include: { uploader: true, subject: true }
        });

        // Notify faculty of new submission
        io.emit('new-submission', presentation);

        res.status(201).json(presentation);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const getPresentations = async (req: AuthRequest, res: Response) => {
    try {
        const { role, userId } = req.user!;
        let presentations;

        if (role === 'STUDENT') {
            presentations = await prisma.presentation.findMany({
                where: { uploaderId: userId },
                include: { subject: true }
            });
        } else if (role === 'FACULTY' || role === 'ADMIN') {
            presentations = await prisma.presentation.findMany({
                include: { subject: true, uploader: true }
            });
        }

        res.json(presentations);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const updateStatus = async (req: AuthRequest, res: Response) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const presentation = await prisma.presentation.update({
            where: { id },
            data: { status },
            include: { uploader: true }
        });

        // Notify student of status update
        io.emit('submission-update', { presentationId: id, status, userId: presentation.uploaderId });

        res.json(presentation);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
