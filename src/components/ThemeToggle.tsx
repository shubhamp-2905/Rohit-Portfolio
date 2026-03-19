import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-12 h-6 rounded-full bg-[var(--border-light)] animate-pulse" />;
  }

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative flex items-center justify-between w-12 h-6 px-1 transition-colors duration-500 rounded-full bg-[var(--border-light)] hover:bg-opacity-80 focus:outline-none"
      aria-label="Toggle theme"
    >
      <div
        className={`absolute w-5 h-5 transition-transform duration-500 transform rounded-full bg-[var(--accent)] flex items-center justify-center
        ${isDark ? "translate-x-6" : "translate-x-0"}`}
      >
        {isDark ? (
          <Moon size={12} className="text-[#0D0D0D]" />
        ) : (
          <Sun size={12} className="text-[#F9F7F2]" />
        )}
      </div>
      <Moon size={12} className="text-[var(--text-muted)] ml-auto" />
      <Sun size={12} className="text-[var(--text-muted)] mr-auto" />
    </button>
  );
}
