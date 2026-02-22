import React, { useState } from 'react';
import { Check, X, Download, Search, Filter, Monitor } from 'lucide-react';
import { motion } from 'framer-motion';

const FacultyDashboard: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const submissions = [
        { id: '1', student: 'Amit Sharma', title: 'Data Structures 101', subject: 'CS201', date: '2026-02-21', status: 'PENDING' },
        { id: '2', student: 'Priya Patel', title: 'TCP/IP Stack', subject: 'NW302', date: '2026-02-20', status: 'PENDING' },
        { id: '3', student: 'Rahul Varma', title: 'SQL Joins', subject: 'DB101', date: '2026-02-19', status: 'APPROVED' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h2 className="text-2xl font-bold font-poppins text-slate-800">Review Submissions</h2>

                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-2.5 text-slate-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search students or titles..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-white"
                        />
                    </div>
                    <button className="flex items-center gap-2 p-2 border border-slate-200 rounded-xl bg-white text-slate-600 hover:bg-slate-50 transition-colors">
                        <Filter className="w-4 h-4" />
                        <span className="text-sm font-medium">Filter</span>
                    </button>
                    <button className="btn-accent flex items-center gap-2">
                        <Monitor className="w-4 h-4" />
                        <span>Connect Smartboard</span>
                    </button>
                </div>
            </div>

            <div className="glass rounded-2xl overflow-hidden shadow-sm">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-100">
                        <tr>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Student</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Title</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Subject</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                        {submissions.map((sub, i) => (
                            <motion.tr
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                key={sub.id}
                                className="hover:bg-slate-50/50 transition-colors"
                            >
                                <td className="px-6 py-4">
                                    <div className="font-semibold text-slate-800">{sub.student}</div>
                                    <div className="text-xs text-slate-400">{sub.date}</div>
                                </td>
                                <td className="px-6 py-4 text-slate-600">{sub.title}</td>
                                <td className="px-6 py-4 text-slate-600 font-mono text-sm">{sub.subject}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold ${sub.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                                        }`}>
                                        {sub.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex justify-end gap-2">
                                        <button className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-colors" title="Approve">
                                            <Check className="w-4 h-4" />
                                        </button>
                                        <button className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors" title="Reject">
                                            <X className="w-4 h-4" />
                                        </button>
                                        <button className="p-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-colors" title="Download">
                                            <Download className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default FacultyDashboard;
