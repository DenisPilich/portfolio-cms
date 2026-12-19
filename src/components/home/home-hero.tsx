import { Fragment } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { LayerStack } from "@/components/home/layer-stack";

/**
 * Первый экран «Build Sheet».
 *
 * Вместо приветствия-шаблона — короткий тезис о том, что здесь можно
 * увидеть: один разработчик проходит путь от наброска до релиза.
 * Заголовок набран крупной антиквой Fraunces; слова проявляются по одному
 * после того, как уйдёт заставка (класс page-ready ставит PageLoader).
 *
 * Справа — стопка слоёв Interface → Server → Data → Delivery. Это не
 * иллюстрация ради украшения: она повторяет реальные группы навыков
 * и сразу объясняет, что значит «full-stack» в этом портфолио.
 *
 * Секции под hero намеренно без Reveal-обёрток: один orchestrated-момент
 * при загрузке, дальше только отклик на действия пользователя.
 */
const HEADLINE_WORDS = "From first sketch to shipped.".split(" ");

export function HomeHero() {
  const wordStep = 60;
  const leadDelay = HEADLINE_WORDS.length * wordStep + 160;

  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden">
      {/* Точки миллиметровки: едва заметная сетка только за первым экраном. */}
      <div
        aria-hidden
        className="home-grid pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto w-full max-w-6xl px-6 pt-14 pb-20 sm:px-10 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32">
        <div className="grid grid-cols-1 items-end gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="hero-reveal text-base text-muted-foreground">
              {siteConfig.name}, full-stack developer
            </p>

            <h1 className="mt-6 font-display text-[clamp(3.3rem,7.8vw,7.1rem)] leading-[0.9] tracking-[-0.035em] text-balance">
              {HEADLINE_WORDS.map((word, index) => (
                <Fragment key={`${word}-${index}`}>
                  <span
                    style={{ animationDelay: `${index * wordStep}ms` }}
                    className="hero-reveal inline-block"
                  >
                    {word}
                  </span>{" "}
                </Fragment>
              ))}
            </h1>

            <p
              style={{ animationDelay: `${leadDelay}ms` }}
              className="hero-reveal mt-7 max-w-[46ch] text-lg leading-relaxed text-muted-foreground sm:text-xl"
            >
              I design the interface, build the server, model the data and take
              the whole thing live.
            </p>

            <div
              style={{ animationDelay: `${leadDelay + 120}ms` }}
              className="hero-reveal mt-9 flex flex-wrap items-center gap-x-7 gap-y-4"
            >
              <Link
                href="#portfolio"
                className="inline-flex items-center border border-primary bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
              >
                See selected work
              </Link>
              <Link
                href="/contact"
                className="text-sm font-medium underline decoration-foreground/35 underline-offset-[6px] transition-colors hover:text-primary hover:decoration-primary"
              >
                Start a conversation
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <LayerStack />
          </div>
        </div>
      </div>
    </section>
  );
}
