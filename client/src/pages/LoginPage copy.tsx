import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '../store/AuthContext';
import api from '../services/api';
import { LogIn, Mail, Lock, User as UserIcon, RefreshCw, Smartphone } from 'lucide-react';
import { motion } from 'framer-motion';

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
    role: z.enum(['ADMIN', 'FACULTY', 'STUDENT', 'SMARTBOARD']),
});

type LoginForm = z.infer<typeof loginSchema>;

const LoginPage: React.FC = () => {
    const { login } = useAuth();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { register, handleSubmit, formState: { errors }, watch } = useForm<LoginForm>({
        resolver: zodResolver(loginSchema),
        defaultValues: { role: 'STUDENT' }
    });

    const selectedRole = watch('role');

    const onSubmit = async (data: LoginForm) => {
        setLoading(true);
        setError('');
        try {
            const response = await api.post('/auth/login', data);
            login(response.data.user, response.data.accessToken, response.data.refreshToken);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    const roleColors: Record<string, string> = {
        ADMIN: 'border-red-500 text-red-500',
        FACULTY: 'border-blue-500 text-blue-500',
        STUDENT: 'border-emerald-500 text-emerald-500',
        SMARTBOARD: 'border-cyan-500 text-cyan-500',
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass max-w-md w-full p-8 rounded-2xl"
            >
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-primary mb-2">EduSlide Pro</h1>
                    <p className="text-slate-500">Sign in to manage your presentations</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Role Selection */}
                    <div className="flex justify-between gap-2 mb-4">
                        {['STUDENT', 'FACULTY', 'ADMIN', 'SMARTBOARD'].map((role) => (
                            <label key={role} className={`flex-1 cursor-pointer`}>
                                <input
                                    type="radio"
                                    {...register('role')}
                                    value={role}
                                    className="hidden"
                                />
                                <div className={`text-[10px] text-center p-2 rounded-lg border-2 transition-all ${selectedRole === role ? roleColors[role] : 'border-transparent bg-slate-50 text-slate-400'}`}>
                                    {role}
                                </div>
                            </label>
                        ))}
                    </div>

                    <div className="space-y-4">
                        <div className="relative">
                            <Mail className="absolute left-3 top-3 text-slate-400 w-5 h-5" />
                            <input
                                {...register('email')}
                                type="email"
                                placeholder="Email Address"
                                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            />
                            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
                        </div>

                        <div className="relative">
                            <Lock className="absolute left-3 top-3 text-slate-400 w-5 h-5" />
                            <input
                                {...register('password')}
                                type="password"
                                placeholder="Password"
                                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            />
                            {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>}
                        </div>
                    </div>

                    {error && <div className="text-red-500 text-sm text-center bg-red-50 p-2 rounded-lg">{error}</div>}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary flex items-center justify-center gap-2"
                    >
                        {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <LogIn className="w-5 h-5" />}
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <div className="mt-8 text-center text-sm text-slate-500">
                    <p>Forgot password? <a href="#" className="text-primary font-semibold">Reset here</a></p>
                </div>
            </motion.div>
        </div>
    );
};

export default LoginPage;
