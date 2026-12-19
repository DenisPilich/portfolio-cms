import Image from "next/image";
import Link from "next/link";
import { formatMonthYear } from "@/lib/format";
import type { Project } from "@/generated/prisma/client";

/**
 * Портфолио как индексированный список, а не сетка одинаковых карточек.
 *
 * Каждый проект — самостоятельная строка с номером, датой, названием,
 * описанием, стеком и снимком. Номера здесь настоящие: это упорядоченный
 * список работ, а не декоративные счётчики. Линии-разделители и общий ритм
 * держат страницу как оглавление, а не как набор виджетов.
 *
 * Никаких скруглений, теней и «чипов»: технологии перечислены обычным
 * текстом, поэтому стек не спорит с заголовком и читается как часть
 * инженерной записи. Единственное движение — отклик на наведение
 * или фокус: картинка мягко приближается, название подкрашивается.
 */
function ProjectRow({ project, index }: { project: Project; index: number }) {
  const href = `/projects/${project.slug}`;
  const stack = Array.from(new Set(project.techStack));

  /*
   * В заголовке обычный дефис даёт перенос прямо внутри слова:
   * «Plumbing e-» / «commerce store». Неразрывный дефис (U+2011)
   * держит слово целиком, а неразрывный пробел перед тире не позволяет
   * тире начать новую строку. Текст в базе при этом не меняется.
   */
  const displayTitle = project.title
    .replaceAll("-", "\u2011")
    .replaceAll(" — ", "\u00A0— ");

  return (
    <li className="group border-t border-foreground/20">
      <article className="grid grid-cols-1 gap-x-8 gap-y-7 py-10 sm:grid-cols-12 sm:gap-x-8 sm:py-14">
        <div className="flex gap-4 sm:col-span-7 sm:gap-5">
          <span
            aria-hidden
            className="shrink-0 pt-0.5 font-display text-xl leading-none text-primary tabular-nums sm:text-2xl"
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="min-w-0">
            <p className="text-sm text-muted-foreground">
              {formatMonthYear(project.publishedAt)}
            </p>

            <h3 className="mt-2 font-display text-[clamp(2.1rem,3.8vw,3.5rem)] leading-[0.95] tracking-[-0.02em] text-balance">
              <Link
                href={href}
                className="transition-colors group-hover:text-primary hover:text-primary focus-visible:text-primary focus-visible:underline focus-visible:underline-offset-[0.12em]"
              >
                {displayTitle}
              </Link>
            </h3>

            <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-foreground/80 text-pretty">
              {project.summary}
            </p>

            {stack.length > 0 && (
              <p className="mt-5 max-w-[60ch] text-sm leading-relaxed text-muted-foreground">
                {stack.join(", ")}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <Link
                href={href}
                className="font-semibold underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
              >
                Read the case study
              </Link>

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted-foreground transition-colors hover:text-primary hover:underline hover:underline-offset-4"
                >
                  Source code
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted-foreground transition-colors hover:text-primary hover:underline hover:underline-offset-4"
                >
                  Live demo
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="sm:col-span-5">
          <Link
            href={href}
            aria-label={`Open the ${project.title} case study`}
            className="block overflow-hidden border border-foreground/15 bg-muted focus-visible:outline-offset-4"
          >
            {project.coverImage ? (
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={project.coverImage}
                  alt={`Screenshot of ${project.title}`}
                  fill
                  sizes="(min-width: 1024px) 460px, (min-width: 640px) 38vw, 100vw"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                />
              </div>
            ) : (
              <div className="flex aspect-[16/10] items-center justify-center p-6 text-center font-display text-2xl text-muted-foreground">
                {project.title}
              </div>
            )}
          </Link>
        </div>
      </article>
    </li>
  );
}

export function HomeWork({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return null;
  }

  return (
    <section id="portfolio" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        <div className="border-t border-foreground/20 pt-14 sm:pt-16">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
            <h2 className="font-display text-[clamp(2.9rem,5.4vw,5rem)] leading-[0.92] tracking-[-0.025em] text-balance lg:col-span-7">
              Selected work.
            </h2>

            <p className="max-w-[44ch] text-base leading-relaxed text-muted-foreground sm:text-lg lg:col-span-5 lg:ml-auto lg:text-right">
              Projects I&apos;ve taken from first sketch to production. Open one
              to see how it works inside.
            </p>
          </div>

          <ol className="mt-10 list-none sm:mt-14">
            {projects.map((project, index) => (
              <ProjectRow key={project.id} project={project} index={index} />
            ))}
          </ol>

          <div className="border-t border-foreground/20 py-7">
            <Link
              href="/projects"
              className="text-sm font-semibold underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
            >
              Browse all projects
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
