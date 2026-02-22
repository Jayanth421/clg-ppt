import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../store/AuthContext';
import {
    LayoutDashboard,
    BookOpen,
    UploadCloud,
    Settings,
    LogOut,
    Bell,
    Users,
    ScreenShare,
    Layers
} from 'lucide-react';
import { motion } from 'framer-motion';

interface DashboardLayoutProps {
    children: React.ReactNode;
    role: string;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, role }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const menuItems = {
        STUDENT: [
            { path: '/student', icon: LayoutDashboard, label: 'Dashboard' },
            { path: '/student/subjects', icon: BookOpen, label: 'Subjects' },
            { path: '/student/upload', icon: UploadCloud, label: 'Upload PPT' },
            { path: '/student/settings', icon: Settings, label: 'Settings' },
        ],
        FACULTY: [
            { path: '/faculty', icon: LayoutDashboard, label: 'Overview' },
            { path: '/faculty/review', icon: Layers, label: 'Submissions' },
            { path: '/faculty/smartboard', icon: ScreenShare, label: 'Connect' },
            { path: '/faculty/settings', icon: Settings, label: 'Settings' },
        ],
        ADMIN: [
            { path: '/admin', icon: LayoutDashboard, label: 'Statistics' },
            { path: '/admin/management', icon: Users, label: 'Users & Depts' },
            { path: '/admin/smartboards', icon: ScreenShare, label: 'Smartboards' },
            { path: '/admin/settings', icon: Settings, label: 'System' },
        ]
    }[role as keyof typeof menuItems] || [];

    return (
        <div className="flex h-screen bg-slate-50 font-inter">
            {/* Sidebar */}
            <aside className="w-64 bg-primary text-white p-6 flex flex-col">
                <div className="mb-10">
                    <h2 className="text-2xl font-bold font-poppins">EduSlide Pro</h2>
                    <span className="text-xs text-primary-foreground/70 uppercase tracking-widest">{role} Panel</span>
                </div>

                <nav className="flex-1 space-y-2">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                ${isActive ? 'bg-white/20 text-white' : 'text-primary-foreground/70 hover:bg-white/10 hover:text-white'}
              `}
                        >
                            <item.icon className="w-5 h-5" />
                            <span className="font-medium">{item.label}</span>
                        </NavLink>
                    ))}
                </nav>

                <button
                    onClick={logout}
                    className="mt-auto flex items-center gap-3 px-4 py-3 rounded-xl text-primary-foreground/70 hover:bg-red-500/20 hover:text-red-200 transition-all"
                >
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">Sign Out</span>
                </button>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-bold text-slate-800">Welcome, {user?.name}</h1>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="relative p-2 text-slate-400 hover:text-primary transition-colors">
                            <Bell className="w-6 h-6" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="w-10 h-10 rounded-full bg-slate-200 border border-slate-300"></div>
                    </div>
                </header>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto p-8">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
