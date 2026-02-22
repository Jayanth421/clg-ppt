import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import api from '../services/api';
import { UserPlus, Mail, Lock, User as UserIcon, BookOpen, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const registerSchema = z.object({
    name: z.string().min(2, "Name is too short"),
    email: z.string().email("Invalid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    role: z.enum(['STUDENT', 'FACULTY']),
    departmentId: z.string().min(1, "Select a department"),
    semester: z.string().optional(),
});

type RegisterForm = z.infer<typeof registerSchema>;

const RegisterPage: React.FC = () => {
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm<RegisterForm>({
        resolver: zodResolver(registerSchema),
        defaultValues: { role: 'STUDENT' }
    });

    const onSubmit = async (data: RegisterForm) => {
        setLoading(true);
        setError('');
        try {
            await api.post('/auth/register', data);
            setSuccess('Registration successful! Please check your email for the OTP.');
            setTimeout(() => navigate('/login'), 3000);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Registration failed.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass max-w-lg w-full p-10 rounded-3xl"
            >
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-primary mb-2">Join EduSlide Pro</h1>
                    <p className="text-slate-500">Create your account to get started</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="relative">
                            <UserIcon className="absolute left-3 top-3 text-slate-400 w-5 h-5" />
                            <input {...register('name')} placeholder="Full Name" className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200" />
                            {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
                        </div>
                        <div className="relative">
                            <Mail className="absolute left-3 top-3 text-slate-400 w-5 h-5" />
                            <input {...register('email')} type="email" placeholder="Email" className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200" />
                            {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
                        </div>
                    </div>

                    <div className="relative">
                        <Lock className="absolute left-3 top-3 text-slate-400 w-5 h-5" />
                        <input {...register('password')} type="password" placeholder="Password" className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200" />
                        {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <select {...register('role')} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white">
                            <option value="STUDENT">Student</option>
                            <option value="FACULTY">Faculty</option>
                        </select>
                        <input {...register('semester')} placeholder="Semester (if Student)" className="w-full px-4 py-3 rounded-xl border border-slate-200" />
                    </div>

                    <div className="relative">
                        <BookOpen className="absolute left-3 top-3 text-slate-400 w-5 h-5" />
                        <select {...register('departmentId')} className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-white">
                            <option value="">Select Department</option>
                            <option value="cs-01">Computer Science</option>
                            <option value="ee-01">Electrical Engineering</option>
                        </select>
                    </div>

                    {error && <div className="text-red-500 text-sm text-center bg-red-50 p-2 rounded-lg">{error}</div>}
                    {success && <div className="text-emerald-500 text-sm text-center bg-emerald-50 p-2 rounded-lg">{success}</div>}

                    <button type="submit" disabled={loading} className="w-full btn-primary py-4 flex items-center justify-center gap-2">
                        <UserPlus className="w-5 h-5" />
                        {loading ? 'Registering...' : 'Complete Registration'}
                    </button>
                </form>

                <p className="mt-6 text-center text-slate-500">
                    Already have an account? <a href="/login" className="text-primary font-bold">Sign In</a>
                </p>
            </motion.div>
        </div>
    );
};

export default RegisterPage;
