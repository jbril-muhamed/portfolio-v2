import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";

const steps = [
    { number: "01", category: "Strategy", title: "Discovery & Research", desc: "Analyzing requirements and market fit to create a solid foundation.", color: "blue" },
    { number: "02", category: "Design", title: "UI/UX Prototyping", desc: "High-fidelity visual design. We create interactive prototypes to validate flows.", color: "purple" },
    { number: "03", category: "Build", title: "Development", desc: "Clean, typed, and tested code using React and Modern Stack components.", color: "emerald" },
    { number: "04", category: "Deploy", title: "Launch", desc: "Deployment to production with monitoring and optimization.", color: "neutral" },
];

const Process = () => {
    const containerRef = useRef(null);
    const stepRefs = useRef([]);
    const { theme } = useTheme();

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"]
    });

    const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    useEffect(() => {
        const handleScroll = () => {
            const viewportCenter = window.innerHeight / 2;

            stepRefs.current.forEach((step) => {
                if (!step) return;
                const dot = step.querySelector('.timeline-dot');
                const inner = step.querySelector('.dot-inner');
                if (!dot || !inner) return;

                const stepRect = step.getBoundingClientRect();

                const isDark = document.documentElement.classList.contains('dark');
                    if (stepRect.top < viewportCenter) {
                        dot.style.borderColor = isDark ? '#fff' : '#262626';
                        dot.style.backgroundColor = isDark ? '#fff' : '#262626';
                        dot.style.boxShadow = isDark ? '0 0 15px rgba(255,255,255,0.6)' : '0 0 10px rgba(0,0,0,0.15)';
                        inner.style.backgroundColor = isDark ? '#000' : '#a3a3a3';
                    } else {
                        dot.style.borderColor = isDark ? '#262626' : '#d4d4d4';
                        dot.style.backgroundColor = isDark ? '#000' : '#fafafa';
                        dot.style.boxShadow = 'none';
                        inner.style.backgroundColor = isDark ? '#525252' : '#737373';
                    }
            });
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleScroll);

        // Initial check
        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleScroll);
        };
    }, [theme]);

    return (
        <section id="process" ref={containerRef} className="relative z-30 bg-neutral-100 dark:bg-black py-32 px-4 md:px-12 border-t border-neutral-200 dark:border-neutral-900 overflow-hidden transition-colors duration-300">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-20">
                    <h2 className="text-3xl font-medium tracking-tight text-neutral-900 dark:text-white">The Methodology</h2>
                    <p className="text-sm text-neutral-600 dark:text-neutral-500 mt-2">Iterative perfection.</p>
                </div>
                <div className="relative grid grid-cols-[50px_1fr] md:grid-cols-[100px_1fr] gap-8">
                    {/* Timeline Track */}
                    <div className="relative h-full">
                        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-neutral-300 dark:bg-neutral-900"></div>
                        <motion.div
                            style={{ height }}
                            className="absolute left-1/2 -translate-x-1/2 top-0 w-px bg-gradient-to-b from-blue-500 via-purple-500 to-emerald-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]"
                        ></motion.div>
                    </div>

                    <div className="space-y-32 pb-32">
                        {steps.map((step, index) => (
                            <div
                                key={index}
                                ref={el => stepRefs.current[index] = el}
                                className="timeline-step relative"
                            >
                                <div className="absolute -left-[61px] md:-left-[111px] top-2 w-[21px] h-[21px] bg-white dark:bg-black border border-neutral-300 dark:border-neutral-800 rounded-full flex items-center justify-center z-10 transition-all duration-300 timeline-dot">
                                    <div className="w-1.5 h-1.5 bg-neutral-400 dark:bg-neutral-600 rounded-full transition-colors duration-300 dot-inner"></div>
                                </div>

                                <span className={`text-xs font-mono mb-2 block tracking-wider text-${step.color === 'neutral' ? 'neutral-500' : step.color + '-600'} dark:text-${step.color === 'neutral' ? 'neutral-400' : step.color + '-500'}`}>
                                    {step.number} / {step.category}
                                </span>
                                <h3 className="text-xl text-neutral-900 dark:text-white font-medium mb-3">{step.title}</h3>
                                <p className="text-sm text-neutral-600 dark:text-neutral-500 leading-relaxed max-w-lg">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Process;
