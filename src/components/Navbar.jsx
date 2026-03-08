import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MenuOverlay from "./MenuOverlay";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <>
            <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-between items-center text-neutral-800 dark:mix-blend-difference dark:text-white">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-neutral-800 text-white dark:bg-white dark:text-black flex items-center justify-center font-bold tracking-tighter text-xs">JM</div>
                    <span className="hidden md:block uppercase tracking-tighter text-xs font-medium opacity-80">Jbril Muhamed</span>
                </div>
                <div className="flex items-center gap-4">
                    <ThemeToggle />
                    <button
                        onClick={() => setIsMenuOpen(true)}
                        className="group flex items-center gap-2 text-xs font-normal tracking-wide text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white transition-colors"
                    >
                        <span className="uppercase">Menu</span>
                        <div className="space-y-1.5">
                            <span className="block w-6 h-px bg-current group-hover:w-4 transition-all duration-300"></span>
                            <span className="block w-6 h-px bg-current group-hover:w-8 transition-all duration-300"></span>
                        </div>
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {isMenuOpen && <MenuOverlay onClose={() => setIsMenuOpen(false)} />}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
