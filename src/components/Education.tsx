import { motion } from "framer-motion";

const education = [
  {
    year: "2013–2019",
    school: "K. J. Mehata High School",
    degree: "SSC",
    highlight: "Foundation",
  },
  {
    year: "2019–2022",
    school: "Government Polytechnic Nashik",
    degree: "Diploma — Mech. Engg.",
    highlight: "Core Studies",
  },
  {
    year: "2022–2025",
    school: "Vishwakarma Institute of Technology, Pune",
    degree: "B.Tech — Mech. Engg.",
    highlight: "Specialization",
  },
];

export function Education() {
  return (
    <section id="education" className="py-24 relative border-y border-[var(--border-light)] glass-card">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 md:mb-24 text-center"
        >
          <div className="text-[var(--accent)] font-mono text-sm tracking-widest mb-4 inline-block">
            // 05 — EDUCATION
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            Academic Foundation
          </h2>
        </motion.div>

        <div className="relative">
          {/* Desktop connecting line */}
          <div className="hidden md:block absolute top-[100px] left-0 right-0 h-px border-t border-[var(--accent)] border-dashed opacity-50 z-0" />

          <div className="flex flex-col md:flex-row justify-between gap-12 relative z-10">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group flex-1 bg-[var(--card)] hover:bg-[var(--background)] border border-[var(--border-light)] hover:border-[var(--accent)] rounded-2xl p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(232,150,15,0.1)] relative overflow-hidden"
              >
                {/* Visual Connector Dot */}
                <div className="hidden md:block absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[var(--background)] border-2 border-[var(--accent)] z-20 transition-transform group-hover:scale-110 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                </div>

                <div className="text-[var(--accent)] font-mono text-sm tracking-widest uppercase font-bold mb-4">
                  {edu.year}
                </div>
                
                <h3 className="text-2xl font-display font-bold text-[var(--text-main)] mb-2 mt-4">
                  {edu.degree}
                </h3>
                
                <div className="text-[var(--text-muted)] text-base font-medium mb-6">
                  {edu.school}
                </div>
                
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest bg-[var(--background)] group-hover:bg-[var(--card)] w-fit px-3 py-1 rounded-full border border-[var(--border-light)] text-[var(--text-muted)] transition-colors">
                  <span className="text-[var(--accent)]">★</span> {edu.highlight}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
