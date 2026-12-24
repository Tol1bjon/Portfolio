import Link from "next/link";

const NotFound = () => {
  return (
    <div className="flex min-h-[calc(100vh-10rem)] flex-col items-center justify-center text-center">
      <h1 className="flex items-center gap-3 font-mono tracking-tight text-foreground select-none">
        <span className="text-8xl font-black sm:text-9xl">4</span>
        <svg
          viewBox="0 0 72 96"
          fill="none"
          stroke="currentColor"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-[4.5rem] w-auto text-muted sm:h-[6rem]"
          aria-hidden="true"
        >
          <path d="M22 26L6 48l16 22" />
          <path d="M42 10L30 86" />
          <path d="M50 26l16 22-16 22" />
        </svg>
        <span className="text-8xl font-black sm:text-9xl">4</span>
      </h1>

      <p className="mt-5 text-base text-muted sm:text-lg">
        Page not found.
      </p>

      <Link href="/" className="mt-8 inline-flex items-center gap-2.5 rounded-lg border border-border px-5 py-2.5 text-[15px] font-medium text-foreground transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-muted" aria-hidden="true">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        <span>Back to home page</span>
      </Link>
    </div>
  );
};

export default NotFound;
