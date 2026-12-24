"use client";

import { useEffect } from "react";
import { motion } from "motion/react";

export type InfoData = {
  name: string;
  job: string;
  title: string;
  email: string;
  avatar?: string;
};

const Section1Client = ({ info }: { info: InfoData }) => {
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
      if (key === "e") {
        window.location.href = `mailto:${info.email}`;
      } else if (key === "r") {
        window.open("/cv.pdf", "_blank", "noopener,noreferrer");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [info.email]);

  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: "easeOut" }} className="flex flex-col items-start gap-6 sm:flex-row sm:gap-8">
      <div className="h-32 w-32 shrink-0 overflow-hidden rounded-xl border border-border bg-[#141413] sm:h-36 sm:w-36">
        {info.avatar ? (
          <img src={info.avatar} alt={info.name} className="h-full w-full object-cover"/>
        ) : (
          <div className="flex h-full w-full items-center justify-center text-foreground/80">
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-label="RT"
            >
              <path d="M3 19V5h18M17 5v14M7 5a3.5 3.5 0 0 1 0 7H3m4 0 4 7" />
            </svg>
          </div>
        )}
      </div>

      <div className="flex flex-col">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {info.name}
        </h1>
        <p className="mt-1.5 text-[15px] text-muted sm:text-base">
          {info.job}
        </p>
        <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base">
          {info.title}
        </p>

        <div className="mt-5 flex items-center gap-4">
          <motion.a href={`mailto:${info.email}`} whileHover={{ y: -2 }} whileTap={{ y: 0 }} transition={{ duration: 0.15 }} className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <span>Email</span>
            <kbd className="rounded bg-border px-1.5 py-0.5 font-mono text-[11px] font-medium text-foreground">
              E
            </kbd>
          </motion.a>

          <motion.a href="/cv.pdf" target="_blank" rel="noopener noreferrer" whileHover={{ y: -2 }} whileTap={{ y: 0 }} transition={{ duration: 0.15 }} className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
            </svg>
            <span>CV</span>
            <kbd className="rounded bg-border px-1.5 py-0.5 font-mono text-[11px] font-medium text-foreground">
              R
            </kbd>
          </motion.a>
        </div>
      </div>
    </motion.section>
  );
};

export default Section1Client;
