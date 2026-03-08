import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const services = [
    {
        title: "Conceptual Void",
        desc: "Sketching / Ideation",
        phase: "PHASE 01",
        image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2400&auto=format&fit=crop"
    },
    {
        title: "Structural Integrity",
        desc: "Modeling / Simulation",
        phase: "PHASE 02",
        image: "https://images.unsplash.com/photo-1629196914375-f7e48f477b6d?q=80&w=2400&auto=format&fit=crop"
    },
    {
        title: "Material Selection",
        desc: "Texturing / Light",
        phase: "PHASE 03",
        image: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg"
    },
    {
        title: "Final Assembly",
        desc: "Construction / Reality",
        phase: "PHASE 04",
        image: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4734259a-bad7-422f-981e-ce01e79184f2_1600w.jpg"
    },
];

const ServiceCard = ({ service, index }) => {
    return (
        <article className="group relative w-[80vw] md:w-[60vw] lg:w-[35vw] h-[50vh] lg:h-[65vh] flex flex-col shrink-0 bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 p-2 lg:p-3 transition-transform duration-500 hover:scale-[1.01] hover:border-neutral-700 hover:bg-neutral-900">
            <div className="w-full h-full bg-neutral-950 overflow-hidden relative">
                <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out opacity-80 group-hover:opacity-100"
                />
                <div className="absolute top-4 right-4 bg-neutral-900/90 backdrop-blur-sm px-2 py-1 text-[10px] font-mono border border-neutral-800 text-neutral-400">
                    {service.phase}
                </div>
            </div>
            <div className="pt-4 px-1 pb-1 flex justify-between items-end">
                <div>
                    <h3 className="text-lg font-medium tracking-tight text-white">{service.title}</h3>
                    <p className="text-xs text-neutral-500 mt-0.5">{service.desc}</p>
                </div>
                <iconify-icon
                    icon="solar:arrow-right-up-linear"
                    className="text-lg opacity-0 group-hover:opacity-100 transition-opacity text-white"
                ></iconify-icon>
            </div>
        </article>
    );
};

const Services = () => {
    const sectionRef = useRef(null);
    const trackRef = useRef(null);
    const [maxTranslate, setMaxTranslate] = useState(0);

    // Track scroll progress of the Right Panel Wrapper (400vh container)
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"]
    });

    // Calculate max translation on mount and resize
    useEffect(() => {
        const calculateMaxTranslate = () => {
            if (trackRef.current) {
                const trackWidth = trackRef.current.scrollWidth;
                const viewportWidth = window.innerWidth;
                const lgBreakpoint = 1024;

                if (viewportWidth >= lgBreakpoint) {
                    const containerWidth = viewportWidth * 0.7; // 70% width for right panel
                    const overflowWidth = trackWidth - containerWidth;
                    setMaxTranslate(overflowWidth + 100); // Add padding
                } else {
                    const overflowWidth = trackWidth - viewportWidth;
                    setMaxTranslate(overflowWidth + 40);
                }
            }
        };

        calculateMaxTranslate();
        window.addEventListener('resize', calculateMaxTranslate);

        // Recalculate after a short delay to ensure images are loaded
        const timeoutId = setTimeout(calculateMaxTranslate, 100);

        return () => {
            window.removeEventListener('resize', calculateMaxTranslate);
            clearTimeout(timeoutId);
        };
    }, []);

    // Transform vertical scroll to horizontal movement
    const x = useTransform(scrollYProgress, [0, 1], [0, -maxTranslate]);

    // Progress bar width (0% to 100%)
    const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <section id="services" className="bg-[#050505] w-full flex flex-col lg:flex-row items-start relative">

            {/* Left Panel: Static Context - Uses Sticky to remain fixed on screen */}
            {/* Added self-start, h-screen, top-0 to ensure it sticks and doesn't scroll away */}
            <div className="w-full lg:w-[30%] h-[30vh] lg:h-screen lg:sticky lg:top-0 self-start flex flex-col justify-end lg:justify-center px-6 md:px-10 pb-8 lg:pb-0 z-30 shrink-0 border-b lg:border-b-0 lg:border-r border-neutral-800/50 relative bg-[#050505] overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#050505] via-transparent to-transparent lg:hidden pointer-events-none"></div>

                <div className="relative z-10">
                    <span className="block text-xs font-mono text-neutral-500 mb-4 tracking-tight">01 — METHODOLOGY</span>
                    <h2 className="text-5xl lg:text-7xl font-semibold tracking-tighter leading-[0.9] text-white mb-6">
                        Design<br />Process
                    </h2>
                    <p className="text-sm lg:text-base text-neutral-400 leading-relaxed font-normal max-w-xs">
                        Our approach deconstructs the conventional void. We slide through phases of abstraction to find the concrete reality of space.
                    </p>

                    <div className="mt-8 flex items-center gap-2 text-xs font-medium uppercase tracking-wider cursor-pointer group w-max opacity-60 hover:opacity-100 transition-opacity">
                        <span className="border-b border-transparent group-hover:border-white pb-0.5 transition-all text-white">Explore Projects</span>
                        <iconify-icon icon="solar:arrow-right-linear" className="text-sm transition-transform group-hover:translate-x-1 text-white"></iconify-icon>
                    </div>
                </div>
            </div>

            {/* Right Panel Wrapper: ONLY this element has the 400vh height to drive the scroll */}
            <div ref={sectionRef} className="w-full lg:w-[70%] relative" style={{ height: "400vh" }}>

                {/* Right Panel Sticky Content: Pinned while the wrapper scrolls */}
                <div className="sticky top-0 h-[70vh] lg:h-screen w-full overflow-hidden flex items-center bg-[#050505]">

                    {/* The Horizontal Track */}
                    <motion.div
                        ref={trackRef}
                        style={{ x }}
                        className="absolute left-0 top-0 h-full flex items-center px-6 lg:px-20 gap-12 lg:gap-24 will-change-transform"
                    >
                        {services.map((service, i) => (
                            <ServiceCard key={i} service={service} index={i} />
                        ))}

                        {/* Final Spacer/CTA */}
                        <div className="w-[30vw] h-[50vh] lg:h-[65vh] shrink-0 flex flex-col justify-center items-start pl-10 border-l border-neutral-800 border-dashed">
                            <h4 className="text-2xl font-semibold tracking-tight text-neutral-600 mb-2">Next Steps</h4>
                            <a href="#" className="text-4xl lg:text-5xl font-semibold tracking-tighter text-white hover:text-neutral-400 transition-colors">Start Project</a>
                        </div>
                    </motion.div>

                    {/* Custom Progress Bar */}
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-neutral-800">
                        <motion.div
                            style={{ width: progressWidth }}
                            className="h-full bg-white transition-all duration-75 ease-linear"
                        ></motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
