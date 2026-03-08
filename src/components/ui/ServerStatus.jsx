import { motion } from "framer-motion";

const ServerStatus = () => {
    return (
        <div className="relative group">
            {/* Holographic Container */}
            <div className="absolute inset-0 bg-emerald-500/10 blur-xl rounded-full opacity-50 group-hover:opacity-75 transition-opacity duration-1000"></div>

            <motion.div
                className="relative flex items-center gap-3 px-4 py-2 bg-white/90 dark:bg-neutral-900/80 backdrop-blur-md rounded-full border border-emerald-400/50 dark:border-emerald-500/30 shadow-md dark:shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                initial={{ y: 0 }}
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
                {/* Pulsing Dot */}
                <div className="relative w-2 h-2">
                    <motion.div
                        className="absolute inset-0 bg-emerald-400 rounded-full"
                        animate={{ scale: [1, 2, 1], opacity: [1, 0, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    ></motion.div>
                    <div className="absolute inset-0 bg-emerald-400 rounded-full"></div>
                </div>

                <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-bold">System Online</span>
                    <span className="text-[10px] text-emerald-600/90 dark:text-emerald-500/80 font-mono">Latency: 24ms</span>
                </div>
            </motion.div>
        </div>
    );
};

export default ServerStatus;
