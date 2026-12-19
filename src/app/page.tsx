import { getPublishedProjects, getSkills } from "@/lib/queries";
import { HomeHero } from "@/components/home/home-hero";
import { HomeWork } from "@/components/home/home-work";
import { HomeSkills } from "@/components/home/home-skills";
import { HomeContact } from "@/components/home/home-contact";

/**
 * Главная — лист о работе: hero, избранные проекты, навыки, контакт.
 *
 * Это альтернативный дизайн на ветке redesign/home-frontend-design.
 * Прежняя версия (hero с орбитой, плитки навыков и карточки проектов)
 * осталась на master и в старых компонентах, чтобы было с чем сравнить.
 *
 * Данные читаются параллельно; секции не оборачиваются в Reveal:
 * единственный входной момент — последовательность первого экрана.
 */
export default async function HomePage() {
  const [projects, skills] = await Promise.all([
    getPublishedProjects(),
    getSkills(),
  ]);

  return (
    <div className="home-page">
      <HomeHero />
      <HomeWork projects={projects} />
      <HomeSkills skills={skills} />
      <HomeContact />
    </div>
  );
}
