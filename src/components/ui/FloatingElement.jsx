import { motion } from "framer-motion";

const FloatingElement = ({ children, delay = 0, duration = 4, yOffset = 10, className = "" }) => {
    return (
        <motion.div
            animate={{ y: [0, -yOffset, 0] }}
            transition={{
                duration: duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: delay,
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

export default FloatingElement;
