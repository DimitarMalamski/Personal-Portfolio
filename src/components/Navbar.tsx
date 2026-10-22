"use client";

import { useEffect, useState } from "react";
import { scrollToSection } from "@/utils/scroll";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const activeSection = useActiveSection();
  const scrollProgress = useScrollProgress();
  const reducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile menu on scroll
  useEffect(() => {
    function closeOnScroll() {
      setMenuOpen(false);
    }

    window.addEventListener("scroll", closeOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", closeOnScroll);
  }, []);

  const linkClass = (id: string) =>
    `relative transition-colors ${
      activeSection === id ? "text-ink" : "text-muted hover:text-ink"
    }`;

  const go = (id: string) => {
    scrollToSection(id);
    setMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-rule bg-paper/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <button
          onClick={() => go("top")}
          className="serif text-lg text-ink transition-opacity hover:opacity-70"
          aria-label="Back to top"
        >
          DM
        </button>

        <div className="flex items-center gap-2">
          <div className="hidden gap-6 text-sm md:flex">
            {links.map((link) => (
              <button
                key={link.id}
                onClick={() => go(link.id)}
                aria-current={activeSection === link.id ? "true" : undefined}
                className={linkClass(link.id)}
              >
                {link.label}
              </button>
            ))}
          </div>

          <span className="ml-4 hidden h-4 w-px bg-rule md:block" aria-hidden />
          <ThemeToggle />

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center text-lg text-ink md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            ☰
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-rule bg-paper/95 backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col gap-4 px-6 py-4 text-sm">
            {links.map((link) => (
              <button
                key={link.id}
                onClick={() => go(link.id)}
                aria-current={activeSection === link.id ? "true" : undefined}
                className={`text-left ${linkClass(link.id)}`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Scroll progress indicator */}
      <div className="absolute bottom-0 left-0 right-0 h-px" aria-hidden>
        <div
          className="h-full origin-left bg-trace"
          style={{
            transform: `scaleX(${scrollProgress})`,
            transition: reducedMotion ? "none" : "transform 120ms linear",
          }}
        />
      </div>
    </nav>
  );
}
