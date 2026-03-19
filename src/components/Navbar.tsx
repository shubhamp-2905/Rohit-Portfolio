import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { motion, useScroll, useSpring } from "framer-motion";

const navLinks = [
  { text: "Home", href: "#home" },
  { text: "About", href: "#about" },
  { text: "Experience", href: "#experience" },
  { text: "Work", href: "#work" },
  { text: "Skills", href: "#skills" },
  { text: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-0.5 bg-[var(--accent)] origin-left z-50 pointer-events-none"
        style={{ scaleX }}
      />
      <header
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          scrolled ? "glass-nav py-4 border-b border-[var(--accent)] border-opacity-30" : "bg-transparent py-6"
        }`}
      >
        <div className="container px-6 mx-auto flex items-center justify-between max-w-7xl">
          <a href="#" className="flex items-baseline font-display font-bold text-2xl tracking-tight z-50">
            ROHIT
            <span className="text-[var(--accent)] ml-0.5">.</span>
            P
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-8 text-sm font-medium tracking-widest uppercase">
              {navLinks.map((link) => (
                <li key={link.text}>
                  <a
                    href={link.href}
                    className="relative group py-2 text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
                  >
                    {link.text}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[var(--accent)] transition-all duration-300 ease-in-out group-hover:w-full"></span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="w-px h-6 bg-[var(--border-light)]" />
            <ThemeToggle />
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-4 md:hidden z-50">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[var(--text-main)] p-2 -mr-2"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Overlay */}
        <div
          className={`fixed inset-0 bg-[var(--background)] flex flex-col items-center justify-center transition-all duration-500 z-40 ${
            mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
        >
          <ul className="flex flex-col items-center gap-8 text-2xl font-display font-semibold tracking-wider">
            {navLinks.map((link, index) => (
              <li
                key={link.text}
                style={{
                  transform: mobileMenuOpen ? "translateY(0)" : "translateY(20px)",
                  opacity: mobileMenuOpen ? 1 : 0,
                  transition: `all 0.4s ease ${index * 0.1}s`,
                }}
              >
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-[var(--accent)] transition-colors"
                >
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>
    </>
  );
}
