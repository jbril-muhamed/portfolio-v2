import { motion } from "framer-motion";

const MenuOverlay = ({ onClose }) => {
    const links = ["Work", "Services", "Stack", "Contact"];

    return (
        <motion.div
            initial={{ clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
            animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
            exit={{ clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[90] bg-neutral-50 dark:bg-[#080808] flex flex-col transition-colors duration-300"
        >
            <div className="relative z-10 w-full px-6 py-6 flex justify-between items-center border-b border-neutral-200 dark:border-neutral-900">
                <div className="uppercase tracking-tighter text-sm font-medium text-neutral-900 dark:text-white">JM—Studio</div>
                <button onClick={onClose} className="text-neutral-800 dark:text-white hover:text-neutral-500 dark:hover:text-neutral-400 transition-colors">
                    {/* Close Icon - Solar icon replacement */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10s10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17L12 13.41L8.41 17L7 15.59L10.59 12L7 8.41L8.41 7L12 10.59L15.59 7L17 8.41L13.41 12L17 15.59z" /></svg>
                </button>
            </div>

            <div className="relative z-10 flex flex-col justify-center items-center h-full space-y-8">
                {links.map((link, i) => (
                    <motion.a
                        key={link}
                        href={`#${link.toLowerCase()}`}
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        transition={{ delay: 0.1 * i, duration: 0.5 }}
                        onClick={onClose}
                        className="menu-link text-5xl md:text-7xl font-light tracking-tight text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
                    >
                        {link}
                    </motion.a>
                ))}
            </div>
        </motion.div>
    );
};

export default MenuOverlay;
