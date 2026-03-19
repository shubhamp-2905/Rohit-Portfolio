import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Automated Fixture Design",
    type: "CAD",
    description: "Designed a custom fixture for high-precision CNC milling operations, reducing setup time by 30%.",
    tags: ["SolidWorks", "CNC", "Fixture Design"],
  },
  {
    id: 2,
    title: "Production Line Optimization",
    type: "Manufacturing",
    description: "Analyzed and re-engineered production workflow at Procal Solution, improving throughput efficiency.",
    tags: ["VMC", "Lean Manufacturing", "Quality Control"],
  },
  {
    id: 3,
    title: "Mechanical System Analysis",
    type: "Research",
    description: "Stress and thermal analysis of a mechanical component using FEM methodology.",
    tags: ["FEM", "SolidWorks Simulation", "Stress Analysis"],
  },
];

const filters = ["All", "CAD", "Manufacturing", "Research"];

export function Work() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = projects.filter(
    (p) => activeFilter === "All" || p.type.includes(activeFilter)
  );

  return (
    <section id="work" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div>
            <div className="text-[var(--accent)] font-mono text-sm tracking-widest mb-4">
              // 03 — MY WORK
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold">Featured Projects</h2>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeFilter === filter
                    ? "bg-[var(--accent)] text-[#0D0D0D]"
                    : "bg-[var(--card)] border border-[var(--border-light)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--text-main)]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Project Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="group relative bg-[var(--card)] border border-[var(--border-light)] hover:border-[var(--accent)] rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(232,150,15,0.15)] perspective-1000"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Image Placeholder with Blueprint geometric pattern */}
                <div className="w-full h-48 bg-[var(--background)] border-b border-[var(--border-light)] relative overflow-hidden group-hover:bg-[#1A1A1A] transition-colors duration-500">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/blueprint.png')] opacity-10" />
                  
                  {/* Subtle hover gear visual */}
                  <motion.div 
                     animate={{ rotate: 180 }}
                     transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                     className="absolute -bottom-10 -right-10 w-32 h-32 border border-[var(--border-light)] border-dashed rounded-full opacity-0 group-hover:opacity-50 transition-opacity duration-300" 
                  />
                  
                  <div className="absolute inset-4 border border-[var(--border-light)] opacity-30 pointer-events-none" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[var(--text-muted)] font-mono text-xs tracking-widest uppercase opacity-50">
                    Image visualizer
                  </div>
                </div>

                <div className="p-8">
                  <div className="text-[var(--accent)] font-mono text-xs font-bold uppercase tracking-widest mb-3">
                    {project.type}
                  </div>
                  <h3 className="text-2xl font-display font-bold text-[var(--text-main)] mb-4">
                    {project.title}
                  </h3>
                  <p className="text-[var(--text-muted)] leading-relaxed text-sm mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-[var(--background)] px-3 py-1 text-[10px] font-mono uppercase tracking-widest rounded-full border border-[var(--border-light)] text-[var(--text-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* View Project Link */}
                  <div className="mt-auto group/link flex items-center gap-2 text-[var(--text-main)] font-bold text-sm uppercase tracking-widest cursor-pointer w-fit">
                    View Project
                    <ArrowRight size={16} className="text-[var(--accent)] transition-transform group-hover/link:translate-x-2" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
