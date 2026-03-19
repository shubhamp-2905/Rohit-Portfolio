import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";

export function Hero() {
  const headline = "Engineered with Precision.";

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Background Shapes */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[20%] right-[10%] w-[30vw] h-[30vw] rounded-full bg-[var(--accent)] opacity-[0.03] blur-3xl mix-blend-screen" />
        <div className="absolute bottom-[20%] left-[10%] w-[40vw] h-[40vw] rounded-full bg-[var(--border-light)] opacity-[0.05] blur-3xl mix-blend-screen" />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10 grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Content (60%) */}
        <div className="lg:col-span-7 flex flex-col items-start gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 bg-[var(--card)] border border-[var(--border-light)] px-4 py-2 rounded-full uppercase tracking-wider text-xs font-mono text-[var(--text-main)]"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
            Graduate Engineering Trainee @ Renishaw
          </motion.div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.1] tracking-tight">
            {headline.split(" ").map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 * index, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block mr-4 inline-flex"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-lg md:text-xl text-[var(--text-muted)] max-w-2xl leading-relaxed"
          >
            Mechanical Engineer turning complex problems into elegant, functional solutions — from CNC floors to cutting-edge metrology systems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap items-center gap-6 mt-4"
          >
            <a
              href="#work"
              className="group flex items-center justify-center gap-2 bg-[var(--accent)] text-[#0D0D0D] font-bold px-8 py-4 rounded-full transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_0_20px_var(--accent)] hover:-rotate-1"
            >
              MY WORK
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#"
              className="group flex items-center justify-center gap-2 bg-transparent text-[var(--text-main)] font-medium px-8 py-4 rounded-full border border-[var(--border-light)] transition-all duration-300 hover:bg-[var(--card)] hover:border-[var(--text-main)]"
            >
              DOWNLOAD CV
              <Download size={18} className="transition-transform group-hover:-translate-y-1" />
            </a>
          </motion.div>
        </div>

        {/* Right Content (40%) Visual Component */}
        <div className="lg:col-span-5 h-full min-h-[400px] relative hidden lg:flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative w-full aspect-square max-w-[400px]"
          >
            {/* Engineering Grid Underlay */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/blueprint.png')] opacity-10 rounded-full" />
            
            {/* Spinning Technical SVG Gear / Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
              className="absolute inset-[10%] border border-[var(--border-light)] border-dashed rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
              className="absolute inset-[25%] border border-[var(--accent)] opacity-50 border-dotted rounded-full flex items-center justify-center p-8"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full text-[var(--accent)] opacity-80" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="50" cy="50" r="30" />
                <path d="M50 10 v10 m0 60 v10 M10 50 h10 m60 0 h10 M21.7 21.7 l7.1 7.1 m42.4 42.4 l7.1 7.1 M78.3 21.7 l-7.1 7.1 M28.8 71.2 l-7.1 7.1" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </motion.div>

            {/* Middle Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-[var(--accent)] rounded-full blur-[80px] opacity-40 mix-blend-screen pulse-slow" />

            {/* Technical Annotations */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 }}
              className="absolute top-[20%] -left-[10%] flex items-center gap-2"
            >
              <div className="h-px w-10 bg-[var(--text-main)]" />
              <div className="text-[10px] font-mono whitespace-nowrap bg-[var(--card)] px-2 py-1 border border-[var(--border-light)] text-[var(--accent)] uppercase">
                ± 0.001mm tolerance
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 }}
              className="absolute bottom-[20%] -right-[10%] flex items-center gap-2"
            >
              <div className="text-[10px] font-mono whitespace-nowrap bg-[var(--card)] px-2 py-1 border border-[var(--border-light)] text-[var(--text-main)] uppercase">
                SolidWorks
              </div>
              <div className="h-px w-10 bg-[var(--text-main)]" />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
              className="absolute -top-[5%] right-[20%] flex flex-col items-center gap-2"
            >
              <div className="text-[10px] font-mono whitespace-nowrap bg-[var(--card)] px-2 py-1 border border-[var(--border-light)] text-[var(--text-main)] uppercase">
                CNC Precision
              </div>
              <div className="w-px h-10 bg-[var(--text-main)]" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
