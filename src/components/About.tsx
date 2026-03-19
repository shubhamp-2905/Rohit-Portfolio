import { motion } from "framer-motion";

export function About() {
  const stats = [
    { value: "3+", label: "Projects" },
    { value: "2+", label: "Roles" },
    { value: "100%", label: "Passion" },
  ];

  const info = [
    { label: "Location", value: "Pune, Maharashtra", icon: "📍" },
    { label: "Degree", value: "B.Tech Mechanical Engg", icon: "🎓" },
    { label: "Current", value: "Renishaw Metrology Systems", icon: "🏢" },
    { label: "Email", value: "paikrao806@gmail.com", icon: "📧" },
    { label: "LinkedIn", value: "rohitpaikrao-60545b26a", icon: "🔗" },
  ];

  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <div className="text-[var(--accent)] font-mono text-sm tracking-widest mb-4">
            // 01 — ABOUT ME
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight max-w-2xl">
            Driven by gears, <br />
            <span className="text-[var(--text-muted)]">guided by precision.</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 items-start">
          {/* Left: Photo + Stats */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative w-64 h-64 mx-auto mb-12"
            >
              {/* Outer Orbit */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-8 border border-[var(--text-muted)] opacity-30 border-dashed rounded-full"
              />
              
              {/* Inner Amber Ring */}
              <div className="absolute inset-0 rounded-full border-2 border-[var(--accent)] shadow-[0_0_20px_var(--accent)_inset]" />
              
              {/* Avatar Placeholder */}
              <div className="absolute inset-2 rounded-full overflow-hidden bg-[var(--card)] border border-[var(--border-light)] flex items-center justify-center">
                <span className="text-6xl text-[var(--text-muted)] opacity-50 font-display">I'm</span>
                {/* Image tag goes here once provided */}
                {/* <img src="/profile.jpg" alt="Rohit Paikrao" className="w-full h-full object-cover" /> */}
              </div>

              {/* Annotation Lines */}
              <div className="absolute top-1/2 left-[-40px] w-10 h-px bg-[var(--accent)]" />
              <div className="absolute top-[20%] right-[-20px] w-6 h-px bg-[var(--accent)] transform -rotate-45 origin-left" />
            </motion.div>

            {/* Stat Cards */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="bg-[var(--card)] border border-[var(--border-light)] rounded-xl p-4 text-center hover:border-[var(--accent)] hover:shadow-[0_0_15px_var(--accent)] transition-all flex flex-col items-center justify-center"
                >
                  <div className="font-display font-bold text-2xl lg:text-3xl text-[var(--accent)] mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-mono">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Bio */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg text-[var(--text-muted)] leading-relaxed space-y-6"
            >
              <p>
                I'm <strong>Rohit Paikrao</strong>, a Mechanical Engineer from 
                Vishwakarma Institute of Technology, Pune (2025). 
                Currently a Graduate Engineering Trainee at Renishaw 
                Metrology Systems, I work at the intersection of 
                precision manufacturing and advanced measurement.
              </p>
              <p>
                I'm passionate about designing systems that work — 
                really work. From CNC/VMC operations to SolidWorks 
                modeling, I bridge the gap between engineering theory 
                and shop-floor reality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="grid gap-4 mt-4"
            >
              {info.map((item) => (
                <div key={item.label} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 border-b border-[var(--border-light)] pb-4">
                  <div className="flex items-center gap-3 w-40 text-[var(--accent)] font-mono text-sm uppercase tracking-wider">
                    <span className="text-xl">{item.icon}</span>
                    {item.label}
                  </div>
                  <div className="text-[var(--text-main)] font-medium">
                    {item.value}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
