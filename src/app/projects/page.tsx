import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedProjects } from "@/lib/queries";
import { ProjectRow } from "@/components/home/home-work";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected projects and how they are put together.",
};

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();
  const count = projects.length;

  return (
    <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
      <header className="pt-14 pb-12 sm:pt-20 sm:pb-16">
        <h1 className="font-display text-[clamp(3.2rem,7vw,6.4rem)] leading-[0.9] tracking-[-0.03em] text-balance">
          All projects.
        </h1>

        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted-foreground sm:text-xl">
          {count > 0
            ? `${count} project${count === 1 ? "" : "s"} built end to end. Open one to read how it works inside.`
            : "No projects published yet."}
        </p>
      </header>

      {count > 0 ? (
        <ol className="list-none">
          {projects.map((project, index) => (
            <ProjectRow key={project.id} project={project} index={index} />
          ))}
        </ol>
      ) : (
        <p className="border-t border-foreground/20 py-16 text-sm text-muted-foreground">
          Check back later — this section is being filled in.
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-foreground/20 py-8 text-sm">
        <Link
          href="/"
          className="font-semibold underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
        >
          Back to home
        </Link>
        <Link
          href="/search"
          className="text-muted-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
        >
          Search projects
        </Link>
      </div>
    </div>
  );
}
