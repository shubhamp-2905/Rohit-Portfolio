import { motion } from "framer-motion";

const experiences = [
  {
    period: "2025 – Present",
    company: "Renishaw Metrology Systems Limited",
    role: "Graduate Engineering Trainee",
    location: "Hinjewadi Phase 2, Pune",
    description: "Working in precision metrology — one of the most technically demanding fields in mechanical engineering.",
    tags: ["Metrology", "Quality Systems", "Precision Engineering"],
  },
  {
    period: "Jan 2025 – May 2025",
    company: "Procal Solution",
    role: "Manufacturing Intern",
    location: "Pune, Maharashtra",
    description: "Hands-on CNC/VMC operations, production optimization, and quality control in a fast-paced manufacturing environment.",
    tags: ["CNC", "VMC", "Production", "QC"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 relative backdrop-blur-sm border-y border-[var(--border-light)] overflow-hidden" 
             style={{ backgroundColor: "color-mix(in srgb, var(--card) 30%, transparent)" }}>
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02]" />

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 text-center"
        >
          <div className="text-[var(--accent)] font-mono text-sm tracking-widest mb-4 inline-block">
            // 02 — EXPERIENCE
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            Career Timeline
          </h2>
        </motion.div>

        <div className="relative mt-20">
          {/* Center Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-[var(--border-light)] transform md:-translate-x-1/2">
            <div className="absolute top-0 w-full h-1/3 bg-gradient-to-b from-[var(--accent)] to-transparent opacity-50" />
          </div>

          <div className="flex flex-col gap-12">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? "md:justify-end" : "md:justify-start"
                  }`}
                >
                  {/* Timeline Node/Dot */}
                  <div className="absolute left-4 md:left-1/2 top-0 transform -translate-x-[9px] md:-translate-x-1/2 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-[var(--background)] border-2 border-[var(--accent)] z-10 relative">
                      {index === 0 && (
                        <div className="absolute inset-0 rounded-full bg-[var(--accent)] animate-ping opacity-75" />
                      )}
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className={`w-full md:w-[45%] pl-12 md:pl-0 ${isEven ? "md:pl-12" : "md:pr-12 text-left md:text-right"}`}>
                    <div className="glass-card p-6 md:p-8 rounded-2xl relative group hover:border-[var(--accent)] transition-all duration-300 transform hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(232,150,15,0.1)] overflow-hidden">
                      {/* Hover subtle glow inside card */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent)] opacity-0 group-hover:opacity-5 blur-2xl transition-opacity duration-500 rounded-full pointer-events-none" />

                      <div className="text-[var(--accent)] font-mono text-xs md:text-sm tracking-widest mb-2 font-bold uppercase">
                        {exp.period}
                      </div>
                      <h3 className="text-2xl font-display font-bold text-[var(--text-main)] mb-1">
                        {exp.role}
                      </h3>
                      <div className="text-[var(--text-muted)] font-medium mb-1">
                        {exp.company}
                      </div>
                      <div className="text-[var(--text-muted)] text-sm mb-4">
                        📍 {exp.location}
                      </div>
                      <p className="text-[var(--text-main)] text-sm leading-relaxed mb-6">
                        "{exp.description}"
                      </p>

                      <div className={`flex flex-wrap gap-2 ${isEven ? "md:justify-start" : "md:justify-end"}`}>
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="bg-[var(--background)] border border-[var(--border-light)] text-[10px] uppercase font-mono px-3 py-1 rounded-full text-[var(--text-muted)] group-hover:border-[var(--accent)] group-hover:text-[var(--text-main)] transition-colors"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
