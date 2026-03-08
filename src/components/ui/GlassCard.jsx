const GlassCard = ({ children, className = "", hoverEffect = true }) => {
    return (
        <div
            className={`glass rounded-xl p-8 border border-neutral-200 dark:border-white/10 transition-all duration-300 ${hoverEffect ? "hover:border-blue-400/50 dark:hover:border-blue-500/30 hover:shadow-lg dark:hover:shadow-[0_0_15px_rgba(59,130,246,0.1)]" : ""
                } ${className}`}
        >
            {children}
        </div>
    );
};

export default GlassCard;
