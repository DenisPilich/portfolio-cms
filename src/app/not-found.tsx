import Link from "next/link";

/**
 * Страница 404.
 *
 * Next.js показывает её автоматически для несуществующих адресов
 * и при вызове notFound() из компонента.
 */
export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col items-start px-6 py-16 sm:px-10 sm:py-24">
      <p className="font-display text-[clamp(7rem,20vw,16rem)] leading-[0.75] tracking-[-0.04em] text-primary">
        404
      </p>

      <h1 className="mt-6 font-display text-[clamp(2.5rem,5vw,4.2rem)] leading-[0.95] tracking-[-0.02em] text-balance">
        Page not found.
      </h1>

      <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-muted-foreground">
        The address may have changed, or the page was moved. Try starting from
        the home page or browsing the project list.
      </p>

      <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
        <Link
          href="/"
          className="inline-flex items-center border border-primary bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
        >
          Back home
        </Link>
        <Link
          href="/projects"
          className="text-sm font-medium underline decoration-foreground/35 underline-offset-[6px] transition-colors hover:text-primary hover:decoration-primary"
        >
          Projects
        </Link>
      </div>
    </div>
  );
}
