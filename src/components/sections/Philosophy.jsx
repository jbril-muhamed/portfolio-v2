import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const TiltCard = ({ children, className = "" }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x);
    const mouseY = useSpring(y);

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["15deg", "-15deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-15deg", "15deg"]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseXVal = e.clientX - rect.left;
        const mouseYVal = e.clientY - rect.top;
        const xPct = mouseXVal / width - 0.5;
        const yPct = mouseYVal / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`card-3d relative overflow-hidden transition-all duration-200 ease-out ${className}`}
        >
            {children}
        </motion.div>
    );
};

const Philosophy = () => {
    const cards = [
        { title: "Minimalism", desc: "Reducing complexity to focus on what matters. Every element serves a specific purpose.", icon: "solar:minus-circle-linear" },
        { title: "Scalability", desc: "Systems designed to grow without friction. Future-proof codebases that adapt.", icon: "solar:maximize-square-minimalistic-linear" },
        { title: "Performance", desc: "Optimizing every byte for instant load times, ensuring a seamless experience.", icon: "solar:graph-up-linear" },
    ];

    return (
        <section id="philosophy" className="relative z-30 py-32 px-4 md:px-12 border-t border-neutral-200 dark:border-neutral-900 overflow-hidden min-h-[90vh] flex items-center justify-center transition-colors duration-300">
            {/* Video Background */}
            <div className="absolute inset-0 z-0">
                <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-20 grayscale contrast-125">
                    <source src="https://assets.mixkit.co/videos/preview/mixkit-abstract-technology-white-lines-2826-large.mp4" type="video/mp4" />
                    <div className="w-full h-full bg-neutral-200 dark:bg-neutral-900"></div>
                </video>
                <div className="absolute inset-0 bg-gradient-to-b from-neutral-100 via-neutral-100/80 to-neutral-100 dark:from-[#050505] dark:via-[#050505]/60 dark:to-[#050505] z-10"></div>
            </div>

            <div className="max-w-7xl mx-auto relative z-20 w-full perspective-container">
                <div className="text-center mb-24">
                    <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-neutral-900 dark:text-white mb-6 mix-blend-overlay">Design Philosophy</h2>
                    <p className="text-neutral-600 dark:text-neutral-400 max-w-md mx-auto text-sm">Principles that guide every pixel and line of code.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
                    {cards.map((card, i) => (
                        <TiltCard key={i} className="group h-80 rounded-3xl bg-white/70 dark:bg-white/[0.03] border border-neutral-200 dark:border-white/20 backdrop-blur-xl p-8 flex flex-col justify-between hover:bg-white/90 dark:hover:bg-white/[0.06] shadow-xl dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]">
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-neutral-300/30 dark:bg-white/5 blur-[50px] rounded-full group-hover:bg-neutral-400/40 dark:group-hover:bg-white/10 transition-colors"></div>
                            <div className="relative z-10 transform-style-3d group-hover:translate-z-10">
                                <iconify-icon icon={card.icon} width="40" class="text-neutral-600 dark:text-white/80"></iconify-icon>
                            </div>
                            <div className="relative z-10 transform-style-3d group-hover:translate-z-10">
                                <h3 className="text-2xl text-neutral-900 dark:text-white font-medium mb-3 tracking-tight">{card.title}</h3>
                                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-light">{card.desc}</p>
                            </div>
                        </TiltCard>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Philosophy;
