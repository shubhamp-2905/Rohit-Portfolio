export function Footer() {
  return (
    <footer className="py-8 border-t border-[var(--border-light)] bg-[var(--background)]">
      <div className="container mx-auto px-6 max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-[var(--text-muted)] text-sm">
          © {new Date().getFullYear()} Rohit Paikrao. All rights reserved.
        </div>
        
        <div className="text-[var(--text-main)] font-mono text-xs tracking-widest uppercase flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
          Engineered with precision
        </div>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group flex items-center gap-2 text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors text-sm uppercase tracking-widest font-bold"
        >
          Back to top
          <svg
            className="w-4 h-4 transition-transform group-hover:-translate-y-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      </div>
    </footer>
  );
}
