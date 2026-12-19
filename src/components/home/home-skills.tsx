import type { Skill } from "@/generated/prisma/client";

/**
 * Навыки как два разных по характеру списка.
 *
 * Hard skills набраны крупно, в одну типографскую россыпь: это словарь
 * технологий, которые считываются одним взглядом. Без чипов, звёзд и шкал —
 * оценивать себя по баллам тяжело, а читателю это мало что говорит.
 *
 * Soft skills — короткие утверждения с пояснением: у них важна не форма,
 * а смысл, поэтому им нужен обычный спокойный набор и воздух.
 */
export function HomeSkills({ skills }: { skills: Skill[] }) {
  const hardSkills = skills.filter((skill) => skill.category === "HARD");
  const softSkills = skills.filter((skill) => skill.category === "SOFT");

  if (hardSkills.length === 0 && softSkills.length === 0) {
    return null;
  }

  return (
    <section id="skills" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        <div className="border-t border-foreground/20 pt-14 pb-20 sm:pt-16 sm:pb-28">
          <h2 className="font-display text-[clamp(2.9rem,5.4vw,5rem)] leading-[0.92] tracking-[-0.025em] text-balance">
            What I work with.
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
            {hardSkills.length > 0 && (
              <div className="lg:col-span-7">
                <h3 className="text-lg font-semibold">Hard skills</h3>

                <ul className="mt-6 flex list-none flex-wrap gap-x-5 gap-y-2 sm:gap-x-6 sm:gap-y-3">
                  {hardSkills.map((skill, index) => (
                    <li
                      key={skill.id}
                      className="font-display text-[clamp(1.9rem,3.3vw,2.9rem)] leading-[1.1] tracking-[-0.015em]"
                    >
                      {skill.name}
                      {index < hardSkills.length - 1 ? "," : ""}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {softSkills.length > 0 && (
              <div className="lg:col-span-5">
                <h3 className="text-lg font-semibold">Soft skills</h3>

                <ul className="mt-5 list-none">
                  {softSkills.map((skill, index) => (
                    <li
                      key={skill.id}
                      className={
                        index === 0
                          ? "pb-4"
                          : "border-t border-foreground/15 py-4"
                      }
                    >
                      <p className="font-display text-2xl leading-tight tracking-[-0.01em]">
                        {skill.name}
                      </p>
                      {skill.description && (
                        <p className="mt-1.5 max-w-[44ch] text-sm leading-relaxed text-muted-foreground">
                          {skill.description}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
