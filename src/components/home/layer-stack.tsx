/**
 * Стопка слоёв — визуальная метафора полного стека.
 *
 * Каждая плашка — не отдельная карточка-достижение, а один слой одного
 * продукта: Interface, Server, Data, Delivery. Вместе они показывают
 * границы работы, а не набор услуг. Технологии внутри — настоящие навыки
 * из базы, разложенные по слоям, в которых они применяются.
 *
 * Цвета намеренно плоские: никаких градиентов, теней и скруглений.
 * Глубину даёт только ступенчатый сдвиг вправо у нижних слоёв —
 * плашки читаются как стопка листов, а не как набор кнопок.
 */

const STACK_LAYERS = [
  {
    label: "Interface",
    tech: ["React", "Next.js", "Tailwind CSS", "Redux", "Zustand"],
    tone: "bg-primary text-primary-foreground",
    techTone: "text-primary-foreground/80",
  },
  {
    label: "Server",
    tech: ["TypeScript", "Node.js", "Laravel"],
    tone: "bg-accent text-[#101819]",
    techTone: "text-[#101819]/75",
  },
  {
    label: "Data",
    tech: ["PostgreSQL", "Prisma"],
    tone: "bg-foreground text-background",
    techTone: "text-background/80",
  },
  {
    label: "Delivery",
    tech: ["Docker", "Git", "Vite"],
    tone: "border border-foreground bg-background text-foreground",
    techTone: "text-muted-foreground",
  },
] as const;

export function LayerStack() {
  return (
    <div className="lg:pb-1">
      <p className="mb-5 text-sm text-muted-foreground sm:text-base">
        One developer, every layer.
      </p>

      <ul
        aria-label="The four layers I work across"
        className="flex list-none flex-col gap-1.5"
      >
        {STACK_LAYERS.map((layer, index) => (
          <li
            key={layer.label}
            className="hero-reveal group"
            style={{
              animationDelay: `${560 + index * 90}ms`,
              marginLeft: `${index * 4.5}%`,
            }}
          >
            <div
              className={`flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1 px-5 py-4 transition-transform duration-300 ease-out group-hover:-translate-y-1 sm:px-6 sm:py-5 ${layer.tone}`}
            >
              <span className="font-display text-2xl leading-none tracking-[-0.01em] sm:text-[1.9rem]">
                {layer.label}
              </span>
              <span
                className={`max-w-[22rem] text-left text-[0.7rem] leading-relaxed sm:text-right sm:text-xs ${layer.techTone}`}
              >
                {layer.tech.join(", ")}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
