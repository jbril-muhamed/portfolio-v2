import FloatingElement from "../ui/FloatingElement";
import { motion } from "framer-motion";

const stackLayers = [
    {
        title: "Frontend Layer",
        color: "text-purple-400",
        z: "z-30",
        scale: "scale-100",
        opacity: "opacity-100",
        skills: [
            { name: "React", icon: "logos:react" },
            { name: "JavaScript", icon: "logos:javascript" },
            { name: "Tailwind", icon: "logos:tailwindcss-icon" },
            { name: "Framer Motion", icon: "logos:framer" },
        ]
    },
    {
        title: "Backend Layer",
        color: "text-blue-400",
        z: "z-20",
        scale: "scale-95",
        opacity: "opacity-80",
        skills: [
            { name: "Node.js", icon: "logos:nodejs-icon" },
            { name: "Express", icon: "simple-icons:express" },
            { name: "Java", icon: "logos:java" },
            { name: "TypeScript", icon: "logos:typescript-icon" },
        ]
    },
    {
        title: "Database & DevOps",
        color: "text-emerald-400",
        z: "z-10",
        scale: "scale-90",
        opacity: "opacity-60",
        skills: [
            { name: "MongoDB", icon: "logos:mongodb-icon" },
            { name: "PostgreSQL", icon: "logos:postgresql" },
            { name: "Git", icon: "logos:git-icon" },
            { name: "Docker", icon: "logos:docker-icon" },
        ]
    }
];

const Stack = () => {
    return (
        <section id="stack" className="relative z-20 flex flex-col justify-center py-24 px-4 md:px-12 overflow-hidden bg-neutral-100 dark:bg-[#050505] perspective-[1000px] transition-colors duration-300">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-indigo-200/30 dark:from-indigo-900/10 to-transparent rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-4xl mx-auto w-full relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-light tracking-tight text-neutral-900 dark:text-white">Technical Stack</h2>
                    <p className="text-sm text-neutral-600 dark:text-neutral-500 mt-2">From frontend to backend and beyond.</p>
                </div>

                <div className="flex flex-col items-center gap-12 md:gap-8 perspective-1000">
                    {stackLayers.map((layer, layerIndex) => (
                        <motion.div
                            key={layer.title}
                            initial={{ opacity: 0, y: 50, rotateX: 10 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                            transition={{ duration: 0.8, delay: layerIndex * 0.2 }}
                            className={`w-full relative ${layer.z} ${layer.scale} ${layer.opacity}`}
                        >
                            <div className="flex items-center justify-center gap-4 mb-4">
                                <div className={`h-px w-12 bg-current ${layer.color} opacity-30`}></div>
                                <span className={`text-xs font-mono uppercase tracking-widest ${layer.color}`}>{layer.title}</span>
                                <div className={`h-px w-12 bg-current ${layer.color} opacity-30`}></div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {layer.skills.map((tech, index) => (
                                    <FloatingElement key={tech.name} delay={index * 0.1 + layerIndex * 0.2} duration={4} yOffset={5}>
                                        <div className="group flex flex-col items-center justify-center p-6 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-white/60 dark:bg-neutral-900/40 hover:bg-neutral-200/80 dark:hover:bg-neutral-900/80 transition-all duration-300 hover:border-neutral-400 dark:hover:border-white/20 cursor-pointer hover:shadow-md dark:hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] backdrop-blur-sm">
                                            <iconify-icon icon={tech.icon} width="32" class="grayscale-0 md:grayscale group-hover:grayscale-0 transition-all duration-300"></iconify-icon>
                                            <span className="mt-3 text-xs font-medium text-neutral-600 dark:text-neutral-500 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors">{tech.name}</span>
                                        </div>
                                    </FloatingElement>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stack;
