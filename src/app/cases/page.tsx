import { CaseCard } from "@/components/case-card";
import { PageHero } from "@/components/page-hero";
import { TalkCta } from "@/components/talk-cta";
import { cases } from "@/content/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Кейсы",
  description:
    "Кейсы SEO: дилер оборудования, натяжные потолки, литейный завод, окрасочный магазин, юридический блог и компьютерная техника.",
  path: "/cases",
});

export default function CasesPage() {
  const [featured, ...rest] = cases;

  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Главная" }, { label: "Кейсы" }]}
        title="Проекты, где я вёл SEO"
        lead="В карточке — моя зона: аудит, семантика, структура, ТЗ и контроль внедрения. Если проект шёл через агентство, здесь только работа, которую делал я."
      />
      <section className="px-4 pb-8 sm:px-8">
        <div className="mx-auto grid max-w-[1200px] items-start gap-4 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <CaseCard item={featured} featured />
          </div>
          <div className="grid gap-4 lg:col-span-5">
            {rest.slice(0, 2).map((item) => (
              <CaseCard key={item.slug} item={item} />
            ))}
          </div>
          {rest.slice(2).map((item) => (
            <div key={item.slug} className="lg:col-span-4">
              <CaseCard item={item} />
            </div>
          ))}
        </div>
      </section>
      <TalkCta text="Если задача похожа на один из проектов, пришлите сайт. Скажу, какой формат здесь уместен." />
    </>
  );
}
