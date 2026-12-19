import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to get in touch and the contact form.",
};

/**
 * Контакты: слева — способы связи, справа — форма.
 *
 * Отдельная колонка с вертикальной линией заменяет карточку-обёртку:
 * форма остаётся на одной плоскости со страницей, как поля на бланке.
 */
export default function ContactPage() {
  const email = siteConfig.socials.find((social) =>
    social.href.startsWith("mailto:"),
  );
  const emailAddress = email?.href.replace(/^mailto:/, "");
  const links = siteConfig.socials.filter(
    (social) => !social.href.startsWith("mailto:"),
  );

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-14 sm:px-10 sm:py-20">
      <header className="border-b border-foreground/20 pb-10 sm:pb-12">
        <h1 className="max-w-5xl font-display text-[clamp(3rem,7vw,6.4rem)] leading-[0.9] tracking-[-0.03em] text-balance">
          Tell me what you&apos;re building.
        </h1>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-12 sm:mt-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="max-w-[42ch] text-lg leading-relaxed text-muted-foreground">
            Send a message through the form or use any of the links below — I
            reply to the email you leave.
          </p>

          {emailAddress && email && (
            <a
              href={email.href}
              className="mt-8 inline-block max-w-full font-display text-[clamp(1.6rem,2.4vw,2rem)] leading-tight tracking-[-0.01em] break-all underline decoration-foreground/25 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary sm:break-normal"
            >
              {emailAddress}
            </a>
          )}

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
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

        <div className="border-t border-foreground/20 pt-8 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
