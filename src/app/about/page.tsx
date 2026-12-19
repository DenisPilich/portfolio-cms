import type { Metadata } from "next";
import Link from "next/link";
import { getSiteSettings } from "@/lib/queries";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Experience, stack and how I work.",
};

/**
 * About в том же редакционном языке.
 *
 * Текст «обо мне» приходит из настроек сайта, а не зашит в разметку:
 * его по-прежнему можно поменять в админке. Слева — крупная цитата
 * и приглашение посмотреть работы, справа — короткая справка: роль,
 * почта и ссылки.
 */
export default async function AboutPage() {
  const settings = await getSiteSettings();
  const about = settings.about;
  const email = siteConfig.socials.find((social) =>
    social.href.startsWith("mailto:"),
  );
  const emailAddress = email?.href.replace(/^mailto:/, "");
  const links = siteConfig.socials.filter(
    (social) => !social.href.startsWith("mailto:"),
  );

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-14 sm:px-10 sm:py-20">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <h1 className="font-display text-[clamp(3.5rem,8vw,7.3rem)] leading-[0.88] tracking-[-0.035em] text-balance">
            About.
          </h1>

          <p className="mt-10 max-w-[22ch] font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.18] text-balance text-foreground">
            {about ??
              "This text is stored in the database and will be editable from the admin area."}
          </p>

          <p className="mt-8 max-w-[56ch] text-lg leading-relaxed text-muted-foreground">
            {siteConfig.hero.intro}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              href="/projects"
              className="inline-flex items-center border border-primary bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
            >
              See selected work
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium underline decoration-foreground/35 underline-offset-[6px] transition-colors hover:text-primary hover:decoration-primary"
            >
              Get in touch
            </Link>
          </div>
        </div>

        <aside className="lg:col-span-4 lg:col-start-9 lg:pt-4">
          <dl className="border-t border-foreground/20">
            <div className="flex items-baseline justify-between gap-4 border-b border-foreground/15 py-4">
              <dt className="text-sm text-muted-foreground">Role</dt>
              <dd className="text-right text-sm font-medium">
                {siteConfig.role}
              </dd>
            </div>

            {emailAddress && email && (
              <div className="border-b border-foreground/15 py-4">
                <dt className="text-sm text-muted-foreground">Email</dt>
                <dd className="mt-2 text-sm font-medium break-all">
                  <a
                    href={email.href}
                    className="underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
                  >
                    {emailAddress}
                  </a>
                </dd>
              </div>
            )}
          </dl>

          {links.length > 0 && (
            <div className="mt-8">
              <p className="text-sm text-muted-foreground">Elsewhere</p>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
                {links.map((social) => (
                  <li key={social.href}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
