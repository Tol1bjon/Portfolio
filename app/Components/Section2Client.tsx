"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ExperienceItem } from "@/app/Info";
import { TechBadge } from "./TechBadge";

function ExperienceIcon({ id, fallback }: { id: string; fallback: string }) {
  if (id === "soft-club") {
    return (
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#1e3a52] bg-[#0f2436]">
        <svg viewBox="0 0 32 34" className="h-7 w-7" aria-hidden="true">
          <polygon points="6,13 26,8 26,13 6,18" fill="#2570b0" opacity="0" />
          <polygon points="6,8 26,14 26,19 6,13" fill="#2570b0" />
          <polygon points="6,8 26,3 26,8 6,13" fill="#4aa3ec" />
          <polygon points="6,20 26,14 26,19 6,25" fill="#5bb8f5" />
          <polygon points="6,20 26,26 26,31 6,25" fill="#3b97e3" />
        </svg>
      </div>
    );
  }

  if (id === "personal-development") {
    return (
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-[#141413] text-emerald-400">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" x2="20" y1="19" y2="19" />
        </svg>
      </div>
    );
  }

  if (id === "team-projects") {
    return (
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-[#141413] text-violet-400">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
          <line x1="6" x2="6" y1="3" y2="15" />
          <circle cx="18" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <path d="M18 9a9 9 0 0 1-9 9" />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-[#141413] font-mono text-xs font-semibold text-foreground/90">
      {fallback}
    </div>
  );
}

const Section2Client = ({ items }: { items: ExperienceItem[] }) => {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: "easeOut" }}>
      <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
        Experience
      </h2>
      <p className="mt-1 text-sm text-muted sm:text-[15px]">
        My learning journey and practical experience.
      </p>

      <div className="mt-6 divide-y divide-border">
        {items.map((item) => {
          const isOpen = openId === item.id;

          return (
            <div key={item.id} className="py-5 first:pt-2 last:pb-2">
              <button type="button" onClick={() => toggle(item.id)} aria-expanded={isOpen} className="flex w-full cursor-pointer items-start justify-between gap-4 text-left">
                <div className="flex items-start gap-4">
                  <ExperienceIcon id={item.id} fallback={item.shortLabel} />
                  <div>
                    <h3 className="text-[15px] font-semibold text-foreground sm:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted">{item.role}</p>
                  </div>
                </div>

                <span className="shrink-0 text-sm text-muted">
                  {item.period}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22, ease: "easeOut" }} className="overflow-hidden">
                    <div className="pt-4 pl-[60px]">
                      <ul className="space-y-2 text-sm leading-relaxed text-muted sm:text-[15px]">
                        {item.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>

                      {item.stack.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {item.stack.map((tech) => (
                            <TechBadge key={tech} name={tech} />
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
};

export default Section2Client;
