import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin, Linkedin, Github } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background Mesh Gradient Hotspot */}
      <div className="absolute -bottom-[20%] right-[10%] w-[50vw] h-[50vw] rounded-full bg-[var(--accent)] opacity-[0.05] blur-[120px] mix-blend-screen pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-[var(--accent)] font-mono text-sm tracking-widest mb-4">
          // 06 — CONTACT
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-12"
          >
            <h2 className="text-5xl md:text-6xl font-display font-bold leading-tight">
              Let's build something <br />
              <span className="text-[var(--text-muted)]">extraordinary together.</span>
            </h2>

            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="group relative">
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full bg-[var(--card)] border border-[var(--border-light)] text-[var(--text-main)] px-6 py-4 rounded-xl focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all font-medium placeholder-[var(--text-muted)]"
                />
              </div>
              <div className="group relative">
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full bg-[var(--card)] border border-[var(--border-light)] text-[var(--text-main)] px-6 py-4 rounded-xl focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all font-medium placeholder-[var(--text-muted)]"
                />
              </div>
              <div className="group relative">
                <textarea
                  placeholder="Message"
                  rows={5}
                  className="w-full bg-[var(--card)] border border-[var(--border-light)] text-[var(--text-main)] px-6 py-4 rounded-xl focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all font-medium placeholder-[var(--text-muted)] resize-none"
                />
              </div>
              
              <button className="group mt-2 w-full sm:w-auto self-start flex items-center justify-center gap-2 bg-[var(--accent)] text-[#0D0D0D] font-bold px-10 py-5 rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_25px_var(--accent)]">
                SEND MESSAGE
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </motion.div>

          {/* Right: Info + Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center gap-12 lg:pl-12"
          >
            <div className="flex flex-col gap-8">
              <a href="mailto:paikrao806@gmail.com" className="group flex items-center gap-6 hover:translate-x-2 transition-transform duration-300 w-fit">
                <div className="w-14 h-14 shrink-0 rounded-full border border-[var(--border-light)] bg-[var(--card)] group-hover:border-[var(--accent)] flex items-center justify-center text-[var(--accent)] transition-colors">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mb-1">Email</div>
                  <div className="text-xl md:text-2xl font-display font-medium text-[var(--text-main)] group-hover:text-[var(--accent)] transition-colors">
                    paikrao806@gmail.com
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-6">
                <div className="w-14 h-14 shrink-0 rounded-full border border-[var(--border-light)] bg-[var(--card)] flex items-center justify-center text-[var(--accent)]">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mb-1">Based In</div>
                  <div className="text-xl md:text-2xl font-display font-medium text-[var(--text-main)]">
                    Pune, Maharashtra
                  </div>
                </div>
              </div>

              <a href="https://linkedin.com/in/rohitpaikrao-60545b26a" target="_blank" rel="noreferrer" className="group flex items-center gap-6 hover:translate-x-2 transition-transform duration-300 w-fit">
                <div className="w-14 h-14 shrink-0 rounded-full border border-[var(--border-light)] bg-[var(--card)] group-hover:border-[var(--accent)] flex items-center justify-center text-[var(--accent)] transition-colors">
                  <Linkedin size={24} />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mb-1">LinkedIn</div>
                  <div className="text-xl md:text-2xl font-display font-medium text-[var(--text-main)] group-hover:text-[var(--accent)] transition-colors">
                    /in/rohitpaikrao
                  </div>
                </div>
              </a>
            </div>

            <div className="mt-8 pt-8 border-t border-[var(--border-light)] flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full border border-[var(--border-light)] bg-[var(--card)] hover:border-[var(--accent)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent)] transition-all hover:scale-110">
                <Github size={20} />
              </a>
              <a href="mailto:paikrao806@gmail.com" className="w-12 h-12 rounded-full border border-[var(--border-light)] bg-[var(--card)] hover:border-[var(--accent)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent)] transition-all hover:scale-110">
                <Mail size={20} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
