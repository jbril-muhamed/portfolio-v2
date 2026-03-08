import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import FloatingElement from "../ui/FloatingElement";
import ServerStatus from "../ui/ServerStatus";

const Hero = () => {
    return (
        <section className="min-h-screen flex flex-col items-center justify-center relative z-10 overflow-hidden">

            {/* Server Status - Top Right Absolute */}
            <div className="absolute top-24 right-4 md:top-10 md:right-10 z-20">
                <FloatingElement delay={0.5} duration={5} yOffset={5}>
                    <ServerStatus />
                </FloatingElement>
            </div>

            <div className="text-center max-w-5xl px-4 relative z-10 flex flex-col items-center">

                {/* Floating Islands Visualization */}
                <div className="relative w-full max-w-lg h-[300px] mb-12 hidden md:block">
                    {/* Database Island (Bottom Loop) */}
                    <FloatingElement delay={0} duration={8} yOffset={20} className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10">
                        <div className="w-48 h-16 bg-white/80 dark:bg-neutral-900/60 backdrop-blur-md rounded-[100%] border border-neutral-300 dark:border-neutral-700 shadow-lg dark:shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex items-center justify-center relative">
                            <div className="absolute inset-0 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-[100%] blur-md"></div>
                            <span className="text-emerald-600 dark:text-emerald-400 font-mono text-xs tracking-wider">DATABASE</span>
                        </div>
                    </FloatingElement>

                    {/* Connecting Line 1 (Database to Backend) */}
                    <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 60 }}
                        transition={{ delay: 1, duration: 1 }}
                        className="absolute bottom-16 left-1/2 w-px bg-gradient-to-t from-emerald-500/50 to-blue-500/50 -translate-x-1/2 z-0"
                    ></motion.div>

                    {/* Backend Island (Middle Loop) */}
                    <FloatingElement delay={1} duration={7} yOffset={25} className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 z-20">
                        <div className="w-56 h-16 bg-white/80 dark:bg-neutral-800/60 backdrop-blur-xl rounded-[100%] border border-blue-400/50 dark:border-blue-500/30 shadow-lg dark:shadow-[0_10px_30px_rgba(59,130,246,0.1)] flex items-center justify-center relative">
                            <div className="absolute inset-0 bg-blue-500/10 dark:bg-blue-500/5 rounded-[100%] blur-md"></div>
                            <span className="text-blue-600 dark:text-blue-400 font-mono text-xs tracking-wider">BACKEND / API</span>
                        </div>
                    </FloatingElement>

                    {/* Connecting Line 2 (Backend to Frontend) */}
                    <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 60 }}
                        transition={{ delay: 1.5, duration: 1 }}
                        className="absolute top-24 left-1/2 w-px bg-gradient-to-t from-blue-500/50 to-purple-500/50 -translate-x-1/2 z-0"
                    ></motion.div>

                    {/* Frontend Island (Top Loop) */}
                    <FloatingElement delay={2} duration={6} yOffset={30} className="absolute top-0 left-1/2 -translate-x-1/2 z-30">
                        <div className="w-64 h-16 bg-white/90 dark:bg-neutral-900/80 backdrop-blur-2xl rounded-[100%] border border-purple-400/40 dark:border-purple-500/30 shadow-lg dark:shadow-[0_10px_40px_rgba(168,85,247,0.15)] flex items-center justify-center relative">
                            <div className="absolute inset-0 bg-purple-500/10 dark:bg-purple-500/5 rounded-[100%] blur-md"></div>
                            <span className="text-purple-600 dark:text-purple-400 font-mono text-xs tracking-wider">CLIENT SIDE</span>
                        </div>
                    </FloatingElement>
                </div>

                {/* Mobile Fallback Icon (Simple Stack) */}
                <div className="md:hidden mb-8 relative">
                    <div className="w-20 h-20 rounded-full bg-neutral-200 dark:bg-neutral-900/50 border border-neutral-300 dark:border-white/10 flex items-center justify-center animate-pulse">
                        <iconify-icon icon="simple-icons:stackshare" width="40" class="text-neutral-500 dark:text-white/50"></iconify-icon>
                    </div>
                </div>

                <FloatingElement delay={0.2} duration={7} yOffset={20}>
                    <h1 className="text-5xl md:text-8xl lg:text-9xl font-medium tracking-tighter text-neutral-900 dark:text-white mb-6 leading-[0.9]">
                        Fullstack <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-600 via-neutral-400 to-neutral-600 dark:from-neutral-200 dark:via-neutral-500 dark:to-neutral-200">
                            Developer.
                        </span>
                    </h1>
                </FloatingElement>

                <FloatingElement delay={0.4} duration={8} yOffset={10}>
                    <p className="text-base md:text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto font-light leading-relaxed">
                        Hello, I'm <span className="text-neutral-900 dark:text-white font-medium">Jbril Muhamed</span>. Building <span className="text-emerald-600 dark:text-emerald-400/80">fullstack web applications</span>, from <span className="text-purple-600 dark:text-purple-400/80">responsive UIs</span> to <span className="text-blue-600 dark:text-blue-400/80">APIs & databases</span>.
                    </p>
                </FloatingElement>
            </div>

            {/* Resume Button - Bottom Left Absolute */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 1 }}
                className="absolute bottom-10 left-4 md:left-10 z-20"
            >
                <a
                    href={`${import.meta.env.BASE_URL}asset/Resume.pdf`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 px-5 py-2.5 bg-white/80 dark:bg-neutral-900/60 backdrop-blur-md rounded-full border border-neutral-300 dark:border-neutral-700 shadow-lg hover:border-emerald-500/50 dark:hover:border-emerald-500/50 hover:scale-105 transition-all duration-300"
                >
                    <iconify-icon icon="lucide:file-text" class="text-neutral-600 dark:text-neutral-400 group-hover:text-emerald-500 transition-colors"></iconify-icon>
                    <span className="text-sm font-medium text-neutral-800 dark:text-neutral-200 tracking-wide">
                        Look Resume
                    </span>
                </a>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 hidden md:flex"
            >
                <span className="text-[10px] uppercase tracking-widest text-neutral-500 dark:text-neutral-400">Scroll</span>
                <div className="w-px h-12 bg-gradient-to-b from-neutral-800 to-transparent dark:from-white"></div>
            </motion.div>
        </section>
    );
};

export default Hero;
