import Link from "next/link";
import { siteConfig } from "@/lib/site";

/**
 * Финал страницы.
 *
 * Крупная фраза-приглашение и прямой адрес почты вместо ряда одинаковых
 * кнопок. Почта вынесена отдельно и набрана антиквой: это самый быстрый
 * способ связаться. Остальные ссылки — второстепенные, обычным текстом.
 */
export function HomeContact() {
  const email = siteConfig.socials.find((social) =>
    social.href.startsWith("mailto:"),
  );
  const emailAddress = email?.href.replace(/^mailto:/, "");
  const links = siteConfig.socials.filter(
    (social) => !social.href.startsWith("mailto:"),
  );

  return (
    <section id="contact" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        <div className="border-t border-foreground/20 pt-14 sm:pt-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8">
            <h2 className="font-display text-[clamp(2.9rem,5.8vw,5.4rem)] leading-[0.92] tracking-[-0.025em] text-balance lg:col-span-8">
              Have an idea?
              <br />
              Let&apos;s build it end to end.
            </h2>

            <div className="flex flex-col justify-end gap-5 lg:col-span-4">
              <p className="max-w-[34ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
                Tell me what you want to make. I reply on weekdays.
              </p>

              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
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
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-5 pb-20 sm:pb-24">
            {emailAddress && email && (
              <a
                href={email.href}
                className="max-w-full font-display text-[clamp(1.4rem,3vw,2.2rem)] leading-tight tracking-[-0.01em] break-all underline decoration-foreground/25 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary sm:break-normal"
              >
                {emailAddress}
              </a>
            )}

            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center border border-foreground px-5 py-3 text-sm font-semibold transition-colors hover:bg-foreground hover:text-background"
            >
              Send a message
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
