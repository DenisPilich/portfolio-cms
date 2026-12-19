import Link from "next/link";
import { formatMonthYear } from "@/lib/format";
import { keepTitleWordsTogether } from "@/lib/text";
import type { Project } from "@/generated/prisma/client";

/**
 * Компактная строка результата поиска.
 *
 * Это не карточка с рамкой, а запись в списке: линия сверху, название
 * антиквой, дата, описание и стек. Так результаты читаются как продолжение
 * того же индекса работ, что и на главной.
 */
export function ProjectCard({ project }: { project: Project }) {
  const stack = Array.from(new Set(project.techStack));

  return (
    <article className="border-t border-foreground/20 py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="max-w-[28ch] font-display text-3xl leading-[1.02] tracking-[-0.02em] text-balance sm:text-4xl">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors hover:text-primary focus-visible:text-primary focus-visible:underline focus-visible:underline-offset-4"
          >
            {keepTitleWordsTogether(project.title)}
          </Link>
        </h3>

        <time
          dateTime={project.publishedAt?.toISOString?.() ?? undefined}
          className="shrink-0 text-sm text-muted-foreground"
        >
          {formatMonthYear(project.publishedAt)}
        </time>
      </div>

      <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-muted-foreground">
        {project.summary}
      </p>

      {stack.length > 0 && (
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground/80">
          {stack.join(", ")}
        </p>
      )}

      <Link
        href={`/projects/${project.slug}`}
        className="mt-4 inline-block text-sm font-semibold underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
      >
        Read the case study
      </Link>
    </article>
  );
}
