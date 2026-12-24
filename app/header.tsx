"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const GITHUB_URL = "https://github.com/Tol1bjon/";

function Tooltip({ label, shortcut }: { label: string; shortcut: string }) {
  return (
    <span role="tooltip" className="pointer-events-none absolute top-full left-1/2 z-50 mt-3 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#f3f3f1] px-3 py-1.5 text-[13px] font-medium text-[#141413] opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
      <span aria-hidden="true" className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 bg-[#f3f3f1]"/>
      <span className="relative flex items-center gap-2">
        <span>{label}</span>
        <kbd className="rounded bg-[#e2e2df] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[#141413]">
          {shortcut}
        </kbd>
      </span>
    </span>
  );
}

const Header = () => {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const lastKeyRef = useRef<{ key: string; time: number } | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const dark = saved ? saved === "dark" : true;
    document.documentElement.classList.toggle("dark", dark);
    setIsDark(dark);

    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("theme", next ? "dark" : "light");
      return next;
    });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const key = e.key.toLowerCase();
      const now = Date.now();

      if (lastKeyRef.current?.key === "g" && now - lastKeyRef.current.time < 800 && key === "h") {
        lastKeyRef.current = null;
        window.open(GITHUB_URL, "_blank", "noopener,noreferrer");
        return;
      }

      if (key === "g") {
        lastKeyRef.current = { key: "g", time: now };
        return;
      }

      lastKeyRef.current = null;

      if (key === "b") {
        router.push("/blog");
      } else if (key === "k") {
        router.push("/bookmarks");
      } else if (key === "d") {
        toggleTheme();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router]);

  return (
    <header className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-200 ${
        isScrolled ? "bg-background/75 backdrop-blur-md" : "bg-transparent"}`}>
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-6">
        <Link href="/" aria-label="Home" className="text-foreground transition-opacity hover:opacity-80">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.35" strokeLinecap="round" strokeLinejoin="round" aria-label="RT">
                <path d="M3 19V5h18M17 5v14M7 5a3.5 3.5 0 0 1 0 7H3m4 0 4 7" />
            </svg>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-6 text-[15px] text-muted">
          <Link href="/blog" className="group relative py-1 transition-colors hover:text-foreground">
            blog
            <Tooltip label="Blog" shortcut="B" />
          </Link>

          <Link href="/bookmarks" className="group relative py-1 transition-colors hover:text-foreground">
            bookmarks
            <Tooltip label="Bookmarks" shortcut="K" />
          </Link>

          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="group relative flex items-center py-1 transition-colors hover:text-foreground">
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
            </svg>
            <Tooltip label="GitHub" shortcut="G + H" />
          </a>

          <button type="button" onClick={toggleTheme} aria-label="Toggle theme" className="group relative flex cursor-pointer items-center py-1 transition-colors hover:text-foreground">
            {isDark ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            )}
            <Tooltip label="Toggle theme" shortcut="D" />
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
