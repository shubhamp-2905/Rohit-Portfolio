import { motion } from "framer-motion";

const skills = [
  { name: "SolidWorks (CAD)", percent: 90 },
  { name: "CNC/VMC Operations", percent: 80 },
  { name: "Quality Assurance", percent: 85 },
  { name: "Production Optimization", percent: 75 },
  { name: "CNC Programming", percent: 72 },
  { name: "Automation Concepts", percent: 70 },
];

const tools = [
  "SolidWorks", "AutoCAD", "MATLAB", "MS Excel",
  "CNC Ops", "VMC Ops", "GD&T", "QC/QA"
];

const softSkills = [
  "Problem Solving", "Team Collaboration", "Technical Communication",
  "Continuous Learning", "Precision-oriented", "Adaptability"
];

export function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] z-0 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-[80vw] h-[80vw] max-w-4xl text-[var(--accent)]" fill="currentColor">
          <path d="M50 0 A50 50 0 1 1 49.9 0" stroke="currentColor" strokeWidth="2" strokeDasharray="4 8" fill="none" />
          <path d="M50 20 A30 30 0 1 1 49.9 20" stroke="currentColor" strokeWidth="4" fill="none" />
          <path d="M50 40 A10 10 0 1 1 49.9 40" />
        </svg>
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 md:mb-24 text-center md:text-left"
        >
          <div className="text-[var(--accent)] font-mono text-sm tracking-widest mb-4">
            // 04 — SKILLS & TOOLS
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            Engineering Arsenal
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Progress Bars */}
          <div className="flex flex-col gap-8">
            {skills.map((skill, index) => (
              <div key={skill.name}>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-[var(--text-main)] font-medium font-display tracking-wide">{skill.name}</span>
                  <span className="text-[var(--accent)] font-mono text-xs">{skill.percent}%</span>
                </div>
                {/* Progress Bar Track */}
                <div className="h-2 w-full bg-[var(--border-light)] rounded-full overflow-hidden flex">
                  {/* The filled part */}
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percent}%` }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 1.5, delay: index * 0.1, ease: "easeOut" }}
                    className="h-full bg-[var(--accent)] relative"
                  >
                    <div className="absolute inset-0 bg-white/20 w-full animate-pulse blur-[2px]" />
                  </motion.div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Tools Grid & Soft Skills */}
          <div className="flex flex-col gap-12">
            <div>
              <h3 className="text-[var(--text-muted)] font-mono text-xs tracking-widest uppercase mb-6">
                Core Software & Methodologies
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {tools.map((tool, i) => (
                  <motion.div
                    key={tool}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-[var(--card)] border border-[var(--border-light)] text-center py-4 px-2 rounded-xl text-xs font-bold text-[var(--text-main)] hover:border-[var(--accent)] hover:shadow-[0_0_15px_var(--accent)] transition-all duration-300 font-display flex items-center justify-center min-h-[80px]"
                  >
                    {tool}
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[var(--text-muted)] font-mono text-xs tracking-widest uppercase mb-6">
                Professional Traits
              </h3>
              <div className="flex flex-wrap gap-3">
                {softSkills.map((skill, i) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.05 }}
                    className="bg-transparent border border-[var(--border-light)] px-4 py-2 rounded-full text-[var(--text-main)] text-sm whitespace-nowrap hover:bg-[var(--card)] transition-colors cursor-default"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
