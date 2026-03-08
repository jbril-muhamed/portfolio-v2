import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="relative flex items-center justify-center w-10 h-10 rounded-full bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-300 dark:hover:bg-neutral-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-neutral-50 dark:focus:ring-offset-[#050505] focus:ring-sky-500"
        >
            <motion.span
                initial={false}
                animate={{ rotate: theme === "dark" ? 0 : 180 }}
                transition={{ duration: 0.3 }}
                className="relative flex items-center justify-center"
            >
                {theme === "dark" ? (
                    <iconify-icon icon="solar:moon-bold" width="20"></iconify-icon>
                ) : (
                    <iconify-icon icon="solar:sun-bold" width="20"></iconify-icon>
                )}
            </motion.span>
        </button>
    );
};

export default ThemeToggle;
