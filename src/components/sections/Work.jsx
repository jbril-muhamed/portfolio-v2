import GlassCard from "../ui/GlassCard";
import FloatingElement from "../ui/FloatingElement";
import { motion } from "framer-motion";

const projects = [
    {
        title: "Microservices E-Commerce",
        desc: "Distributed e-commerce platform using microservices architecture.",
        tags: ["Microservices", "Docker", "React", "Node.js", "Express", "MongoDB"],
        year: "2025",
        icon: "solar:cart-large-4-bold-duotone",
        color: "blue",
        techStack: [
            { icon: "logos:react", delay: 0 },
            { icon: "logos:nodejs-icon", delay: 1 },
            { icon: "logos:docker-icon", delay: 2 },
            { icon: "simple-icons:express", delay: 3 },
            { icon: "logos:mongodb-icon", delay: 4 },
        ]
    },
    {
        title: "Sky-Light (Hotel Management System)",
        desc: "Hotel management system for efficient booking and administration.",
        tags: ["Hotel Management", "Java", "React", "MySQL"],
        year: "2025",
        icon: "ph:buildings-duotone",
        color: "purple",
        techStack: [
            { icon: "logos:react", delay: 0 },
            { icon: "logos:java", delay: 1 },
            { icon: "logos:mysql", delay: 2 },
        ]
    },
    {
        title: "TenaMED",
        desc: "Safe and Reliable Online Medication Access (in progress)",
        tags: ["Healthcare", "React", "Node.js", "Express", "Postgres", "In Progress"],
        year: "2026",
        icon: "ph:first-aid-kit-duotone",
        color: "emerald",
        techStack: [
            { icon: "logos:react", delay: 0 },
            { icon: "logos:nodejs-icon", delay: 1 },
            { icon: "simple-icons:express", delay: 2 },
            { icon: "logos:postgresql", delay: 3 },
        ]
    }
];

const OrbitingIcon = ({ icon, delay, radius = 40 }) => {
    return (
        <motion.div
            className="absolute left-1/2 top-1/2 -ml-3 -mt-3 w-6 h-6 flex items-center justify-center bg-neutral-900/80 rounded-full border border-white/10 shadow-sm backdrop-blur-sm z-20"
            animate={{
                rotate: 360,
                x: [radius, -radius, radius], // Simplified orbital movement sort of
                y: [0, radius, 0, -radius, 0].map(y => y * 0.5) // Squashed circle for perspective
            }}
            style={{
                x: radius, // Initial position
            }}
        // Actually let's do a proper circular orbit using rotate on parent and counter-rotate on child
        >
            <iconify-icon icon={icon} width="14"></iconify-icon>
        </motion.div>
    );
};
// Better Orbit Implementation
const OrbitSystem = ({ techStack }) => {
    return (
        <div className="absolute top-8 right-8 w-28 h-28 hidden md:flex items-center justify-center pointer-events-none">
            {/* Orbits Rings */}
            <div className="absolute inset-0 border border-neutral-300 dark:border-white/5 rounded-full"></div>
            <div className="absolute inset-4 border border-neutral-300 dark:border-white/5 rounded-full"></div>

            {techStack.map((tech, i) => {
                const calculatedDelay = (10 / techStack.length) * i;
                return (
                    <motion.div
                        key={i}
                        className="absolute w-full h-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear", delay: -calculatedDelay }}
                    >
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white dark:bg-neutral-900/90 border border-neutral-300 dark:border-white/10 rounded-full flex items-center justify-center shadow-lg transform -rotate-0">
                            {/* Counter rotate icon to keep it upright if needed, but rotating might look cool too */}
                            <motion.div animate={{ rotate: -360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear", delay: -calculatedDelay }}>
                                <iconify-icon icon={tech.icon} width="16"></iconify-icon>
                            </motion.div>
                        </div>
                    </motion.div>
                );
            })}
        </div>
    )
}


const Work = () => {
    return (
        <section id="work" className="relative z-10 flex flex-col py-24 px-4 md:px-12 border-t border-neutral-200 dark:border-white/5 bg-neutral-100 dark:bg-[#050505] min-h-screen transition-colors duration-300">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-100/50 dark:from-blue-900/5 to-transparent pointer-events-none"></div>

            <div className="max-w-7xl mx-auto w-full h-full flex flex-col relative z-10">
                <header className="flex justify-between items-end mb-12 border-b border-neutral-300 dark:border-neutral-800 pb-4">
                    <h2 className="text-3xl font-light tracking-tight text-neutral-900 dark:text-white">Projects</h2>
                    <span className="text-xs text-neutral-500 font-mono">SELECTED WORK</span>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <FloatingElement key={index} delay={index * 0.2} duration={5 + index} yOffset={8}>
                            <GlassCard className="h-[28rem] flex flex-col justify-between group overflow-hidden relative cursor-pointer pb-8">
                                {/* Gradient Overlay */}
                                <div className={`absolute inset-0 bg-gradient-to-br from-${project.color}-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                                {/* Orbit System */}
                                <OrbitSystem techStack={project.techStack} />

                                <div className="flex justify-between items-start relative z-10">
                                    <div className={`p-4 bg-neutral-200 dark:bg-neutral-900 rounded-xl border border-neutral-300 dark:border-neutral-800 text-${project.color}-600 dark:text-${project.color}-400 group-hover:text-white group-hover:bg-${project.color}-600 transition-colors shadow-sm dark:shadow-[0_0_15px_rgba(255,255,255,0.05)]`}>
                                        <iconify-icon icon={project.icon} width="28"></iconify-icon>
                                    </div>
                                    <span className="text-xs font-mono text-neutral-500 dark:text-neutral-600 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors border border-neutral-300 dark:border-white/5 px-2 py-1 rounded bg-neutral-200/80 dark:bg-neutral-900/50">{project.year}</span>
                                </div>

                                <div className="relative z-10 mt-auto">
                                    <h3 className="text-2xl font-medium text-neutral-900 dark:text-white mb-3 group-hover:translate-x-1 transition-transform">{project.title}</h3>
                                    <p className="text-sm text-neutral-600 dark:text-neutral-500 leading-relaxed mb-6">{project.desc}</p>

                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="text-[10px] px-2 py-1 bg-neutral-200/80 dark:bg-white/5 rounded border border-neutral-300 dark:border-white/10 text-neutral-600 dark:text-neutral-400 group-hover:border-neutral-400 dark:group-hover:border-white/20 group-hover:bg-neutral-300/80 dark:group-hover:bg-white/10 transition-colors">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </GlassCard>
                        </FloatingElement>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Work;
