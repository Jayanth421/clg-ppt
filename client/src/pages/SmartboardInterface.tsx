import React, { useState, useEffect } from 'react';
import {
    ChevronLeft,
    ChevronRight,
    Maximize,
    Minimize,
    Play,
    Pause,
    Clock,
    QrCode,
    LayoutGrid
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SmartboardInterface: React.FC = () => {
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [showControls, setShowControls] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = 15;
    const [isPlaying, setIsPlaying] = useState(false);
    const [time, setTime] = useState(new Date().toLocaleTimeString());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        let autoplay: any;
        if (isPlaying) {
            autoplay = setInterval(() => {
                setCurrentPage(prev => (prev % totalPages) + 1);
            }, 5000);
        }
        return () => clearInterval(autoplay);
    }, [isPlaying]);

    return (
        <div className={`fixed inset-0 bg-slate-900 text-white overflow-hidden flex flex-col font-inter`}>
            {/* Header / Info bar */}
            <AnimatePresence>
                {showControls && (
                    <motion.header
                        initial={{ y: -100 }}
                        animate={{ y: 0 }}
                        exit={{ y: -100 }}
                        className="h-16 bg-slate-800/80 backdrop-blur-md px-8 flex items-center justify-between z-50"
                    >
                        <div className="flex items-center gap-6">
                            <h2 className="text-xl font-bold font-poppins text-accent">EduSlide Pro <span className="text-white">| Smartboard</span></h2>
                            <div className="h-6 w-[1px] bg-slate-700"></div>
                            <p className="text-slate-300 font-medium">Session: Intro to Quantum Mechanics</p>
                        </div>

                        <div className="flex items-center gap-8">
                            <div className="flex items-center gap-2 text-slate-300">
                                <Clock className="w-5 h-5" />
                                <span className="font-mono text-lg">{time}</span>
                            </div>
                            <QrCode className="w-6 h-6 text-accent cursor-pointer hover:scale-110 transition-transform" />
                        </div>
                    </motion.header>
                )}
            </AnimatePresence>

            {/* Main Content Area */}
            <div
                className="flex-1 relative flex items-center justify-center bg-black"
                onMouseMove={() => {
                    setShowControls(true);
                    // Auto hide controls after 3 seconds
                    const timer = setTimeout(() => setShowControls(false), 3000);
                    return () => clearTimeout(timer);
                }}
            >
                {/* Slide Viewer Wrapper */}
                <div className="w-full h-full max-w-[1920px] max-h-[1080px] bg-white text-slate-900 flex flex-col items-center justify-center p-20 shadow-2xl relative overflow-hidden">
                    <motion.div
                        key={currentPage}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        className="text-center"
                    >
                        <h1 className="text-6xl font-black mb-12 text-primary uppercase">Chapter {currentPage}</h1>
                        <p className="text-3xl text-slate-500 max-w-4xl leading-relaxed">
                            This is a production-ready slide preview. In a real scenario, this would render an
                            iframe pointing to the URL of the PPTX converted to PDF or an interactive slide viewer.
                        </p>
                    </motion.div>

                    {/* Page Indicator */}
                    <div className="absolute bottom-10 right-10 flex items-baseline gap-2">
                        <span className="text-4xl font-bold text-primary">{currentPage}</span>
                        <span className="text-xl text-slate-400">/ {totalPages}</span>
                    </div>
                </div>

                {/* Floating Controls */}
                <AnimatePresence>
                    {showControls && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="absolute bottom-10 left-1/2 -translate-x-1/2 glass bg-slate-800/50 p-2 rounded-2xl flex items-center gap-2 border border-slate-700 shadow-2xl"
                        >
                            <button
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                className="p-4 hover:bg-slate-700/50 rounded-xl transition-colors"
                            >
                                <ChevronLeft className="w-8 h-8" />
                            </button>

                            <button
                                onClick={() => setIsPlaying(!isPlaying)}
                                className="p-4 bg-accent text-white rounded-xl hover:scale-105 transition-all shadow-lg"
                            >
                                {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8" />}
                            </button>

                            <button
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                className="p-4 hover:bg-slate-700/50 rounded-xl transition-colors"
                            >
                                <ChevronRight className="w-8 h-8" />
                            </button>

                            <div className="w-[1px] h-8 bg-slate-700 mx-2"></div>

                            <button className="p-4 hover:bg-slate-700/50 rounded-xl transition-colors">
                                <LayoutGrid className="w-7 h-7" />
                            </button>

                            <button className="p-4 hover:bg-slate-700/50 rounded-xl transition-colors">
                                {isFullscreen ? <Minimize className="w-7 h-7" /> : <Maximize className="w-7 h-7" />}
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default SmartboardInterface;
