import { useState } from "react";
import { motion } from "framer-motion";

const Contact = () => {
    const [formData, setFormData] = useState({ email: "", message: "" });
    const [status, setStatus] = useState("idle"); // idle, sending, success, error

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("sending");

        try {
            // In a real production build, use an environment variable for the API URL
            const response = await fetch("http://localhost:5000/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setStatus("success");
                setFormData({ email: "", message: "" });
                setTimeout(() => setStatus("idle"), 3000);
            } else {
                setStatus("error");
            }
        } catch (error) {
            setStatus("error");
        }
    };

    return (
        <section id="contact" className="relative z-30 bg-neutral-100 dark:bg-black pt-24 pb-12 px-4 border-t border-neutral-200 dark:border-neutral-900 transition-colors duration-300">
            <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">

                {/* Contact Info */}
                <div className="flex flex-col justify-center">
                    <h2 className="text-4xl font-medium tracking-tight text-neutral-900 dark:text-white mb-4">Let's Connect</h2>
                    <p className="text-neutral-600 dark:text-neutral-400 mb-8">
                        Looking to build a fullstack product or scale your app? I'm ready to collaborate on your next project.
                    </p>

                    <div className="grid grid-cols-2 gap-4 mb-8">
                        <a href="mailto:jemud9090@gmail.com" className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-neutral-900/50 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all border border-neutral-200 dark:border-neutral-800 hover:border-emerald-500/50 dark:hover:border-emerald-500/30 group shadow-sm dark:shadow-none">
                            <iconify-icon icon="solar:letter-linear" width="24" class="text-neutral-500 group-hover:text-emerald-600 dark:text-neutral-400 dark:group-hover:text-emerald-400 mb-0"></iconify-icon>
                            <span className="text-sm text-neutral-600 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white">Email Me</span>
                        </a>
                        <a href="https://github.com/jbril-muhamed" target="_blank" className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-neutral-900/50 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all border border-neutral-200 dark:border-neutral-800 hover:border-purple-500/50 dark:hover:border-purple-500/30 group shadow-sm dark:shadow-none">
                            <iconify-icon icon="logos:github-icon" width="24" class="grayscale-0 md:grayscale group-hover:grayscale-0 transition-all mb-0"></iconify-icon>
                            <span className="text-sm text-neutral-600 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white">GitHub</span>
                        </a>
                        <a href="tel:+251920316019" className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-neutral-900/50 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all border border-neutral-200 dark:border-neutral-800 hover:border-blue-500/50 dark:hover:border-blue-500/30 group shadow-sm dark:shadow-none">
                            <iconify-icon icon="solar:phone-calling-linear" width="24" class="text-neutral-500 group-hover:text-blue-600 dark:text-neutral-400 dark:group-hover:text-blue-400 mb-0"></iconify-icon>
                            <span className="text-sm text-neutral-600 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white">Call Me</span>
                        </a>
                        <a href="https://t.me/@JbrilMuhamed" target="_blank" className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-neutral-900/50 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all border border-neutral-200 dark:border-neutral-800 hover:border-sky-500/50 dark:hover:border-sky-500/30 group shadow-sm dark:shadow-none">
                            <iconify-icon icon="logos:telegram" width="24" class="grayscale-0 md:grayscale group-hover:grayscale-0 transition-all mb-0"></iconify-icon>
                            <span className="text-sm text-neutral-600 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white">Telegram</span>
                        </a>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="glass-solid p-8 rounded-2xl shadow-xl dark:shadow-2xl dark:shadow-purple-900/10 border border-neutral-200 dark:border-neutral-800 relative overflow-hidden">
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-600/20 blur-[50px] rounded-full pointer-events-none"></div>

                    <form onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-4">
                        <div>
                            <label htmlFor="email" className="block text-xs font-mono text-neutral-500 mb-2 uppercase tracking-wider">Email</label>
                            <input
                                type="email"
                                id="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                                className="w-full bg-white dark:bg-neutral-900/80 border border-neutral-200 dark:border-neutral-800 rounded-lg p-3 text-neutral-900 dark:text-white focus:outline-none focus:border-purple-500 transition-colors placeholder:text-neutral-400 dark:placeholder:text-neutral-700"
                                placeholder="user@example.com"
                            />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-xs font-mono text-neutral-500 mb-2 uppercase tracking-wider">Message</label>
                            <textarea
                                id="message"
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                required
                                rows="4"
                                className="w-full bg-white dark:bg-neutral-900/80 border border-neutral-200 dark:border-neutral-800 rounded-lg p-3 text-neutral-900 dark:text-white focus:outline-none focus:border-purple-500 transition-colors placeholder:text-neutral-400 dark:placeholder:text-neutral-700"
                                placeholder="Your message..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={status === "sending"}
                            className="mt-2 w-full bg-neutral-800 dark:bg-white text-white dark:text-black font-medium py-3 rounded-lg hover:bg-neutral-700 dark:hover:bg-neutral-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {status === "sending" ? (
                                <>
                                    <iconify-icon icon="eos-icons:loading" width="20" class="animate-spin"></iconify-icon>
                                    <span>Sending...</span>
                                </>
                            ) : status === "success" ? (
                                <span className="text-emerald-600">Message sent</span>
                            ) : (
                                <span>Send message</span>
                            )}
                        </button>
                    </form>
                </div>
            </div>

            <footer className="max-w-4xl mx-auto mt-16 text-center text-xs text-neutral-500 dark:text-neutral-600 flex flex-col md:flex-row justify-between items-center border-t border-neutral-200 dark:border-neutral-900 pt-8">
                <span>© 2026 Jbril Muhamed</span>
                <div className="flex gap-4 mt-4 md:mt-0">
                    <span>Fullstack Developer</span>
                </div>
            </footer>
        </section>
    );
};

export default Contact;
