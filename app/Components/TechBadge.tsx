import type { ReactNode } from "react";

type BadgeStyle = {
  className: string;
  icon: ReactNode;
};

const TECH_STYLES: Record<string, BadgeStyle> = {
  JavaScript: {
    className: "border-[#c7b330]/35 bg-[#c7b330]/15 text-[#dfd06a]",
    icon: (
      <span className="flex h-3.5 w-3.5 items-center justify-center rounded-[2px] bg-[#c7b330]/85 text-[8px] font-bold text-[#141413]">
        JS
      </span>
    ),
  },
  TypeScript: {
    className: "border-[#3178c6]/40 bg-[#3178c6]/20 text-[#86b4e8]",
    icon: (
      <span className="flex h-3.5 w-3.5 items-center justify-center rounded-[2px] bg-[#3178c6]/85 text-[8px] font-bold text-white">
        TS
      </span>
    ),
  },
  React: {
    className: "border-[#4fa8c5]/35 bg-[#4fa8c5]/15 text-[#83cadf]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-3.5 w-3.5" aria-hidden="true">
        <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  "Next.js": {
    className: "border-white/15 bg-white/8 text-foreground/90",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.4 15.2-6.1-7.9v6.2H8.8V7.6h1.6l5.8 7.5V7.6h1.5v9.6Z" />
      </svg>
    ),
  },
  HTML: {
    className: "border-[#c95634]/35 bg-[#c95634]/15 text-[#e0896f]",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
        <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Zm3.4 4.2.3 3.2h8.1l-.3 3.3-3.5 1-3.5-1-.2-2.2H6.5l.4 3.9L12 17l5.1-1.4.6-6.8H9.4l-.2-1.8h8.7l.2-1.8H7.4Z" />
      </svg>
    ),
  },
  CSS: {
    className: "border-[#2b74b8]/40 bg-[#2b74b8]/20 text-[#7eb2e2]",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
        <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Zm3.5 4.2.2 2h8.4l-.3 2.5H8l.2 2h7.4l-.4 3-3.2.9-3.2-.9-.2-2H6.8l.3 3.6L12 19.6l4.9-1.3.9-9.1H7.5Z" />
      </svg>
    ),
  },
  "Tailwind CSS": {
    className: "border-[#3898c8]/35 bg-[#3898c8]/15 text-[#7cc2e6]",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
        <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C15.6 7.1 14.5 6 12 6Zm-5 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4-1-1-2.1-2.1-4.6-2.1Z" />
      </svg>
    ),
  },
  Git: {
    className: "border-[#c8523b]/35 bg-[#c8523b]/15 text-[#df8674]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
        <circle cx="12" cy="18" r="2.2" />
        <circle cx="12" cy="6" r="2.2" />
        <circle cx="18" cy="12" r="2.2" />
        <path d="M12 8.2v7.6M13.6 7.6l2.8 2.8" />
      </svg>
    ),
  },
  GitHub: {
    className: "border-white/15 bg-[#1b1c1e] text-foreground/85",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
      </svg>
    ),
  },
  "React Router": {
    className: "border-[#ca4245]/35 bg-[#ca4245]/15 text-[#e47c7e]",
    icon: null,
  },
  Axios: {
    className: "border-[#5a29e4]/35 bg-[#5a29e4]/15 text-[#9a7ff0]",
    icon: null,
  },
  Motion: {
    className: "border-[#c7b330]/35 bg-[#c7b330]/15 text-[#dfd06a]",
    icon: null,
  },
  Swiper: {
    className: "border-[#0080ff]/35 bg-[#0080ff]/15 text-[#6eb5ff]",
    icon: null,
  },
  i18next: {
    className: "border-[#26a69a]/35 bg-[#26a69a]/15 text-[#6bc8bf]",
    icon: null,
  },
  Zustand: {
    className: "border-[#c99e6b]/35 bg-[#c99e6b]/15 text-[#dfc099]",
    icon: null,
  },
  "shadcn/ui": {
    className: "border-white/15 bg-white/8 text-foreground/90",
    icon: null,
  },
  Zod: {
    className: "border-[#3068b7]/35 bg-[#3068b7]/15 text-[#78a4e3]",
    icon: null,
  },
  "Redux Toolkit": {
    className: "border-[#764abc]/35 bg-[#764abc]/15 text-[#a786dc]",
    icon: null,
  },
  "React Hook Form": {
    className: "border-[#ec5990]/35 bg-[#ec5990]/15 text-[#f08fb3]",
    icon: null,
  },
  "Three.js": {
    className: "border-white/15 bg-white/8 text-foreground/90",
    icon: null,
  },
};

export function TechBadge({ name }: { name: string }) {
  const style = TECH_STYLES[name];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium ${
        style?.className ?? "border-border bg-[#141413] text-foreground/90"
      }`}
    >
      {style?.icon}
      <span>{name}</span>
    </span>
  );
}
