import { Router } from 'express';
import * as authCtrl from '../controllers/auth.controller';
import * as presCtrl from '../controllers/presentation.controller';
import { authenticate, authorize } from '../middleware/auth';
import { upload } from '../middleware/upload';

const router = Router();

// Auth Routes
router.post('/auth/register', authCtrl.register);
router.post('/auth/login', authCtrl.login);
router.post('/auth/verify-otp', authCtrl.verifyOTP);
router.post('/auth/refresh-token', authCtrl.refreshToken);

// Presentation Routes
router.post('/presentations', authenticate, authorize(['STUDENT']), upload.single('file'), presCtrl.uploadPresentation);
router.get('/presentations', authenticate, presCtrl.getPresentations);
router.patch('/presentations/:id/status', authenticate, authorize(['FACULTY', 'ADMIN']), presCtrl.updateStatus);

export default router;
