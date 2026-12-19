import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Markdown } from "@/components/markdown";
import { ProjectGallery } from "@/components/project-gallery";
import { formatDate, toIsoDate } from "@/lib/format";
import { keepTitleWordsTogether } from "@/lib/text";
import { getProjectBySlug, getPublishedProjects } from "@/lib/queries";

/**
 * Список slug'ов, которые Next.js отрендерит заранее, на этапе сборки.
 * Остальные слаги (например, добавленные позже через админку) будут
 * отрендерены по запросу — это поведение задаёт dynamicParams по умолчанию.
 */
export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

/**
 * Страница проекта в том же языке, что и главная.
 *
 * Крупный заголовок-антиква, линейка с датой и ссылками, затем обложка
 * во всю ширину и текст в колонке для чтения. Справа от текста — короткая
 * «спецификация»: стек, набранный обычными словами, без чипов.
 */
export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;

  // Тот же запрос уже выполнялся в generateMetadata, но повторного обращения
  // к базе не будет: функция обёрнута в unstable_cache и возвращает готовый
  // результат.
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const stack = Array.from(new Set(project.techStack));
  const displayTitle = keepTitleWordsTogether(project.title);

  return (
    <article className="mx-auto w-full max-w-6xl px-6 pb-20 sm:px-10 sm:pb-28">
      <div className="pt-8 sm:pt-10">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" aria-hidden />
          All projects
        </Link>
      </div>

      <header className="mt-6 border-b border-foreground/20 pb-10 sm:mt-8 sm:pb-12">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <time dateTime={toIsoDate(project.publishedAt)}>
            {formatDate(project.publishedAt)}
          </time>

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
            >
              Source code
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
            >
              Live demo
            </a>
          )}
        </div>

        <h1 className="mt-4 max-w-5xl font-display text-[clamp(2.9rem,6.5vw,6rem)] leading-[0.9] tracking-[-0.03em] text-balance">
          {displayTitle}
        </h1>

        <p className="mt-7 max-w-[60ch] text-lg leading-relaxed text-muted-foreground sm:text-xl">
          {project.summary}
        </p>
      </header>

      {project.coverImage && (
        <div className="mt-8 border border-foreground/15 bg-muted sm:mt-10">
          <div className="relative aspect-[16/9] overflow-hidden">
            <Image
              src={project.coverImage}
              alt={`Screenshot of ${project.title}`}
              fill
              priority
              sizes="(min-width: 1280px) 1160px, 100vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      )}

      <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-8">
          <Markdown>{project.content}</Markdown>
        </div>

        <aside className="lg:col-span-4">
          <div className="border-t border-foreground/20 pt-5 lg:sticky lg:top-24">
            {stack.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold">Tech stack</h2>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm leading-relaxed text-muted-foreground">
                  {stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>
            )}

            <p className="mt-8 max-w-[32ch] text-sm leading-relaxed text-muted-foreground">
              Built end to end: interface, server, data and delivery.
            </p>
          </div>
        </aside>
      </div>

      {project.images.length > 0 && (
        <section className="mt-16 border-t border-foreground/20 pt-10 sm:mt-20">
          <h2 className="font-display text-4xl leading-none tracking-[-0.02em] sm:text-5xl">
            Gallery
          </h2>
          <p className="mt-4 max-w-[50ch] text-base leading-relaxed text-muted-foreground">
            {project.images.length === 1
              ? "One more look at the project"
              : `${project.images.length} more looks at the project`}{" "}
            — click any image to open it full size.
          </p>

          <ProjectGallery
            images={project.images.map((image) => ({
              url: image.url,
              // Если подпись не заполнили, показываем название проекта:
              // пустой alt заставил бы скринридер прочитать «изображение».
              alt: image.alt ?? project.title,
            }))}
          />
        </section>
      )}
    </article>
  );
}
