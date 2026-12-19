import type { Metadata } from "next";
import { Search } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { MIN_SEARCH_LENGTH, searchProjects } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Search",
  description: "Search across projects.",
  robots: { index: false, follow: true },
};

export default async function SearchPage({
  searchParams,
}: PageProps<"/search">) {
  const params = await searchParams;
  const rawQuery = Array.isArray(params.q) ? params.q[0] : (params.q ?? "");
  const query = rawQuery.trim();

  const { projects } = await searchProjects(query);
  const tooShort = query.length > 0 && query.length < MIN_SEARCH_LENGTH;
  const searched = query.length >= MIN_SEARCH_LENGTH;

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-14 sm:px-10 sm:py-20">
      <h1 className="font-display text-[clamp(3.2rem,7vw,6.4rem)] leading-[0.9] tracking-[-0.03em] text-balance">
        Search the work.
      </h1>
      <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-muted-foreground">
        Looks through project titles, descriptions and tech stacks.
      </p>

      {/*
        Обычная GET-форма: запрос уходит в адресную строку, поэтому ссылкой
        на результаты можно поделиться, а страница работает и без JavaScript.
      */}
      <form
        action="/search"
        method="get"
        className="mt-12 flex flex-wrap items-end gap-4 border-b border-foreground/30 pb-3"
      >
        <label htmlFor="q" className="sr-only">
          Search query
        </label>
        <input
          id="q"
          name="q"
          type="search"
          defaultValue={query}
          placeholder="Try Next.js or AI"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent font-display text-[clamp(1.7rem,3.2vw,2.7rem)] leading-tight tracking-[-0.01em] text-foreground placeholder:text-muted-foreground/45"
        />
        <button
          type="submit"
          className="inline-flex shrink-0 items-center gap-2 border border-primary bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
        >
          <Search className="size-4" aria-hidden />
          Search
        </button>
      </form>

      {tooShort && (
        <p className="mt-8 text-sm text-muted-foreground">
          Please enter at least {MIN_SEARCH_LENGTH} characters.
        </p>
      )}

      {searched && projects.length === 0 && (
        <p className="mt-10 border-t border-foreground/20 pt-8 text-base text-muted-foreground">
          Nothing found for “{query}”.
        </p>
      )}

      {projects.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-3xl leading-none tracking-[-0.02em]">
            Projects{" "}
            <span className="align-baseline font-sans text-base font-normal text-muted-foreground">
              {projects.length}
            </span>
          </h2>

          <div className="mt-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
