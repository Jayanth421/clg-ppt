import React from 'react';
import { Book, FileUp, Clock, CheckCircle, Download } from 'lucide-react';
import { motion } from 'framer-motion';

const StudentDashboard: React.FC = () => {
    const stats = [
        { label: 'Total Subjects', value: '6', icon: Book, color: 'bg-blue-500' },
        { label: 'Uploaded Presentations', value: '12', icon: FileUp, color: 'bg-purple-500' },
        { label: 'Pending Reviews', value: '2', icon: Clock, color: 'bg-amber-500' },
        { label: 'Downloads Available', value: '45', icon: CheckCircle, color: 'bg-emerald-500' },
    ];

    return (
        <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="glass p-6 rounded-2xl flex items-center gap-4"
                    >
                        <div className={`${stat.color} p-3 rounded-xl text-white`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500">{stat.label}</p>
                            <h3 className="text-2xl font-bold">{stat.value}</h3>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Main Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Submissions */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold">Recent Submissions</h2>
                        <button className="text-primary text-sm font-semibold">View All</button>
                    </div>
                    <div className="glass rounded-2xl overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 border-b border-slate-100">
                                <tr>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Title</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Subject</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {[
                                    { title: 'Intro to Quantum Computing', subject: 'Networking', status: 'APPROVED' },
                                    { title: 'Advanced React Patterns', subject: 'Web Dev', status: 'PENDING' },
                                    { title: 'Database Normalization', subject: 'DBMS', status: 'REJECTED' },
                                ].map((item) => (
                                    <tr key={item.title} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-slate-800">{item.title}</td>
                                        <td className="px-6 py-4 text-slate-600">{item.subject}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${item.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-600' :
                                                    item.status === 'PENDING' ? 'bg-amber-100 text-amber-600' :
                                                        'bg-red-100 text-red-600'
                                                }`}>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                                                <Download className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Real-time Notifications */}
                <div className="space-y-4">
                    <h2 className="text-xl font-bold">Alerts</h2>
                    <div className="glass rounded-2xl p-6 space-y-4">
                        {[
                            { type: 'SUCCESS', message: 'Your "Networking" PPT was approved!' },
                            { type: 'INFO', message: 'New semester assignment uploaded.' },
                            { type: 'WARNING', message: 'Incomplete profile detailed.' },
                        ].map((note, i) => (
                            <div key={i} className="flex gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                                <div className={`w-2 h-2 rounded-full mt-2 ${note.type === 'SUCCESS' ? 'bg-emerald-500' :
                                        note.type === 'WARNING' ? 'bg-amber-500' : 'bg-blue-500'
                                    }`}></div>
                                <p className="text-sm text-slate-600">{note.message}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
