const StaticBackground = () => {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-neutral-50 dark:bg-[#050505] transition-colors duration-300">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e5e5_1px,transparent_1px),linear-gradient(to_bottom,#e5e5e5_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] z-0"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-50 via-transparent to-transparent dark:from-[#050505] z-0"></div>

            <div className="glow-blob bg-blue-400 dark:bg-blue-600 w-[500px] h-[500px] -top-20 -right-20 animate-pulse opacity-30 dark:opacity-40" style={{ animationDuration: '10s' }}></div>
            <div className="glow-blob bg-purple-400 dark:bg-purple-600 w-[600px] h-[600px] -bottom-40 -left-20 opacity-15 dark:opacity-20"></div>
            <div className="glow-blob bg-sky-300 dark:bg-cyan-500 w-[300px] h-[300px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10"></div>
        </div>
    );
};

export default StaticBackground;
