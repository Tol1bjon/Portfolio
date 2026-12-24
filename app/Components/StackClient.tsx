"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

const STACK_ICONS: Record<string, ReactNode> = {
  HTML: (
    <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
      <path fill="#E34F26" d="M3 2h18l-1.6 18.2L12 22l-7.4-1.8L3 2Z" />
      <path fill="#EF652A" d="M12 3.5v17l6-1.5L19.3 3.5H12Z" />
      <path
        fill="#fff"
        d="M7 6.5h10l-.2 2.2H9.4l.2 2.3h7l-.6 6.4L12 18.5l-4-1.1-.3-3h2.2l.1 1.4 2 .5 2-.5.2-2.6H7.6L7 6.5Z"
      />
    </svg>
  ),
  CSS: (
    <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
      <path fill="#1572B6" d="M3 2h18l-1.6 18.2L12 22l-7.4-1.8L3 2Z" />
      <path fill="#33A9DC" d="M12 3.5v17l6-1.5L19.3 3.5H12Z" />
      <path
        fill="#fff"
        d="M7 6.5h10l-.3 2.2H9.4l.2 2.2h6.8l-.6 6.5L12 18.5l-3.8-1.1-.3-3H10l.2 1.4 1.8.5 1.9-.5.2-2.7H7.5L7 6.5Z"
      />
    </svg>
  ),
  JavaScript: (
    <svg viewBox="0 0 24 24" className="h-9 w-9 rounded-[3px]" aria-hidden="true">
      <rect width="24" height="24" rx="2.5" fill="#F7DF1E" />
      <path
        fill="#141413"
        d="M10.8 17.7c0 1.6-.9 2.4-2.3 2.4-1.2 0-1.9-.6-2.3-1.4l1.3-.8c.2.4.5.8 1 .8.5 0 .8-.2.8-1v-5.3h1.5v5.3Zm4.9 2.4c-1.5 0-2.5-.7-2.9-1.7l1.3-.8c.3.6.8 1 1.6 1 .7 0 1.1-.3 1.1-.8 0-.6-.4-.8-1.3-1.1l-.5-.2c-1.3-.5-2.1-1.2-2.1-2.5 0-1.3 1-2.2 2.5-2.2 1.1 0 1.9.4 2.4 1.4l-1.3.8c-.3-.5-.6-.7-1.1-.7s-.9.3-.9.7c0 .5.3.7 1.1 1l.5.2c1.5.6 2.3 1.3 2.3 2.7 0 1.5-1.2 2.2-2.6 2.2Z"
      />
    </svg>
  ),
  TypeScript: (
    <svg viewBox="0 0 24 24" className="h-9 w-9 rounded-[3px]" aria-hidden="true">
      <rect width="24" height="24" rx="2.5" fill="#3178C6" />
      <path
        fill="#fff"
        d="M13.2 12.2H10.5v7.5H8.7v-7.5H6V10.7h7.2v1.5Zm4.1 7.7c-1.4 0-2.4-.5-3-1.3l1-.9c.5.6 1.1.9 1.9.9.7 0 1.2-.3 1.2-.8 0-.5-.4-.8-1.4-1.1l-.6-.2c-1.2-.4-1.9-1-1.9-2.2 0-1.2 1-2 2.4-2 1 0 1.9.3 2.5 1l-.9.9c-.4-.4-.9-.7-1.5-.7-.6 0-1 .3-1 .7 0 .5.4.7 1.3 1l.6.2c1.4.5 2.1 1.1 2.1 2.3 0 1.3-1.1 2.2-2.7 2.2Z"
      />
    </svg>
  ),
  React: (
    <svg viewBox="0 0 24 24" fill="none" className="h-9 w-9 text-[#61DAFB]" aria-hidden="true">
      <circle cx="12" cy="12" r="2.1" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.4" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.4" transform="rotate(120 12 12)" />
    </svg>
  ),
  "Next.js": (
    <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#000" stroke="currentColor" strokeWidth="1" className="text-border" />
      <path fill="#fff" d="M16.6 17.5 10 8.9v6.6H8.6V7.5h1.5l6.2 8.1V7.5h1.4v10h-1.1Z" />
    </svg>
  ),
  "Tailwind CSS": (
    <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#38BDF8]" fill="currentColor" aria-hidden="true">
      <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C15.6 7.1 14.5 6 12 6Zm-5 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4-1-1-2.1-2.1-4.6-2.1Z" />
    </svg>
  ),
  "shadcn/ui": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="h-9 w-9 text-foreground" aria-hidden="true">
      <line x1="17" y1="5" x2="7" y2="19" />
      <line x1="19" y1="11" x2="13" y2="19" />
    </svg>
  ),
  MUI: (
    <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
      <path fill="#007FFF" d="M2 5v9.5l3 1.7V9.9l4.5 2.6v3.5l3 1.7v-3.5L17 11.6v4.6l3-1.7V5l-7.5 4.3L2 5Z" />
      <path fill="#0059B2" d="m12.5 17.7 7.5-4.3v3.5l-4.5 2.6-3-1.8Z" />
    </svg>
  ),
  Zustand: (
    <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
      <circle cx="6.5" cy="7" r="2.8" fill="#B68A5A" />
      <circle cx="17.5" cy="7" r="2.8" fill="#B68A5A" />
      <ellipse cx="12" cy="13.5" rx="7.5" ry="6.5" fill="#C99E6B" />
      <ellipse cx="12" cy="15.2" rx="3.4" ry="2.5" fill="#E8CFAF" />
      <circle cx="9.2" cy="12" r="1" fill="#141413" />
      <circle cx="14.8" cy="12" r="1" fill="#141413" />
      <ellipse cx="12" cy="14.4" rx="1.1" ry=".75" fill="#141413" />
    </svg>
  ),
  Jotai: (
    <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
      <path
        fill="#E5E5E3"
        d="M12 3.5c-4.1 0-7 3.1-7 7.3v7.7l2.4-1.7 2.3 1.7 2.3-1.7 2.3 1.7 2.3-1.7 2.4 1.7v-7.7c0-4.2-2.9-7.3-7-7.3Z"
      />
      <circle cx="9.7" cy="10.5" r="1.2" fill="#141413" />
      <circle cx="14.3" cy="10.5" r="1.2" fill="#141413" />
    </svg>
  ),
  "Redux Toolkit": (
    <svg viewBox="0 0 24 24" fill="none" stroke="#764ABC" strokeWidth="1.6" className="h-9 w-9" aria-hidden="true">
      <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-30 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(30 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(90 12 12)" />
      <circle cx="12" cy="12" r="1.8" fill="#764ABC" stroke="none" />
    </svg>
  ),
  "React Hook Form": (
    <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
      <rect x="4" y="3" width="16" height="18" rx="3" fill="#EC5990" />
      <path fill="#fff" d="M8 8h8v1.8H8V8Zm0 3.5h8v1.8H8v-1.8Zm0 3.5h5v1.8H8V15Z" />
    </svg>
  ),
  Zod: (
    <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
      <polygon points="6,4 18,4 22,10 12,21 2,10" fill="#3068B7" />
      <polygon points="6,4 12,10 2,10" fill="#5B8FE0" />
      <polygon points="18,4 22,10 12,10" fill="#255496" />
      <polygon points="6,4 18,4 12,10" fill="#467CD0" />
    </svg>
  ),
  "TanStack Query": (
    <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
      <circle cx="12" cy="6.5" r="3" fill="#FF4154" />
      <circle cx="17.2" cy="10.2" r="3" fill="#FF4154" />
      <circle cx="15.2" cy="16.2" r="3" fill="#FF4154" />
      <circle cx="8.8" cy="16.2" r="3" fill="#FF4154" />
      <circle cx="6.8" cy="10.2" r="3" fill="#FF4154" />
      <circle cx="12" cy="12" r="3.2" fill="#FACC15" />
    </svg>
  ),
  "Node.js": (
    <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
      <polygon
        points="12,2 21,7 21,17 12,22 3,17 3,7"
        fill="none"
        stroke="#5FA04E"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text
        x="12"
        y="15"
        textAnchor="middle"
        fill="#5FA04E"
        fontSize="8.5"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        JS
      </text>
    </svg>
  ),
  PostgreSQL: (
    <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
      <path
        fill="#336791"
        d="M12 3.5c-4.5 0-7.5 2.7-7.5 6.8 0 3.2 1.7 5.3 3.2 6.1v3.1c0 .8.6 1.5 1.5 1.5s1.4-.6 1.4-1.4v-2.4c.4.1.9.1 1.4.1s1 0 1.4-.1v2.4c0 .8.6 1.4 1.4 1.4s1.5-.7 1.5-1.5v-3.1c1.5-.8 3.2-2.9 3.2-6.1 0-4.1-3-6.8-7.5-6.8Z"
      />
      <circle cx="9.5" cy="9.5" r="1.1" fill="#fff" />
      <circle cx="14.5" cy="9.5" r="1.1" fill="#fff" />
    </svg>
  ),
  Git: (
    <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
      <rect
        x="4.5"
        y="4.5"
        width="15"
        height="15"
        rx="2.5"
        transform="rotate(45 12 12)"
        fill="#F05032"
      />
      <circle cx="12" cy="8.2" r="1.4" fill="#fff" />
      <circle cx="12" cy="15.8" r="1.4" fill="#fff" />
      <circle cx="15.5" cy="12" r="1.4" fill="#fff" />
      <path stroke="#fff" strokeWidth="1.5" d="M12 9.4v5.2M12.8 9l2 2" />
    </svg>
  ),
  GitHub: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-9 w-9 text-foreground" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  ),
  Vercel: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-9 w-9 text-foreground" aria-hidden="true">
      <polygon points="12,4 22,20 2,20" />
    </svg>
  ),
};

const StackClient = ({ items }: { items: string[] }) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
        Stack
      </h2>
      <p className="mt-1 text-sm text-muted sm:text-[15px]">
        Tools I reach for most days.
      </p>

      <div className="mt-6 overflow-hidden rounded-xl border border-border bg-border">
        <div className="grid grid-cols-2 gap-px sm:grid-cols-4 md:grid-cols-5">
          {items.map((name) => (
            <div
              key={name}
              title={name}
              className="flex flex-col items-center justify-center gap-3 bg-background px-3 py-6 text-center transition-colors hover:bg-[#141413]"
            >
              {STACK_ICONS[name] ?? (
                <span className="flex h-9 w-9 items-center justify-center rounded-md border border-border font-mono text-xs text-muted">
                  {name.slice(0, 2)}
                </span>
              )}
              <span className="max-w-full truncate text-sm text-muted">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default StackClient;
