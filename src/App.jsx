import Navbar from "./components/Navbar";
import StaticBackground from "./components/StaticBackground";
import Hero from "./components/sections/Hero";
import Work from "./components/sections/Work";
import Stack from "./components/sections/Stack";
import Experience from "./components/sections/Experience";
import Services from "./components/sections/Services";
import Process from "./components/sections/Process";
import Philosophy from "./components/sections/Philosophy";
import Contact from "./components/sections/Contact";

function App() {
    return (
        <div className="relative bg-neutral-50 text-neutral-700 dark:bg-[#050505] dark:text-neutral-300 antialiased overflow-x-hidden selection:bg-sky-400/30 selection:text-white transition-colors duration-300">
            <Navbar />
            <StaticBackground />
            {/* This is a comment inside JSX */}
            <main className="relative w-full z-10">
                <Hero />
                <Work />
                <Stack />
                <Experience />
                {/*<Services />*/}
                <Process />
                <Philosophy />
                <Contact />
            </main>
        </div>
    );
}

export default App;
