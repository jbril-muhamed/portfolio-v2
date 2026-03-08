const Experience = () => {
    return (
        <section className="relative z-30 bg-white dark:bg-[#050505] py-32 px-4 md:px-12 border-t border-neutral-200 dark:border-neutral-900 transition-colors duration-300">
            <div className="max-w-4xl mx-auto relative">
                <div className="absolute -left-20 top-0 w-40 h-40 bg-purple-400/20 dark:bg-purple-600/10 blur-[50px] rounded-full pointer-events-none"></div>

                <h2 className="text-sm font-medium text-neutral-500 uppercase tracking-wider mb-12 relative z-10">Experience</h2>

                <div className="space-y-0 relative z-10">
                    <div className="group flex flex-col md:flex-row md:items-center justify-between py-6 border-b border-neutral-200 dark:border-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-900/30 transition-colors px-2 cursor-pointer">
                        <div className="mb-2 md:mb-0">
                            <h3 className="text-neutral-900 dark:text-white font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">Fullstack Developer</h3>
                            <span className="text-neutral-500 text-sm">Freelance / Contract</span>
                        </div>
                        <div className="text-right">
                            <span className="text-neutral-500 font-mono text-xs">2024 — Present</span>
                        </div>
                    </div>
                    <div className="group flex flex-col md:flex-row md:items-center justify-between py-6 border-b border-neutral-200 dark:border-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-900/30 transition-colors px-2 cursor-pointer">
                        <div className="mb-2 md:mb-0">
                            <h3 className="text-neutral-900 dark:text-white font-medium group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">Junior Programmer</h3>
                            <span className="text-neutral-500 text-sm">Development Projects</span>
                        </div>
                        <div className="text-right">
                            <span className="text-neutral-500 font-mono text-xs">2023 — 2024</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
