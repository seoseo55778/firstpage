import { PageHero } from "@/components/page-hero";
import { TalkCta } from "@/components/talk-cta";
import { process as workStages } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import Link from "next/link";

export const metadata = pageMeta({
  title: "Подход",
  description:
    "Как устроена личная SEO-практика Гордея Гежи: один специалист, понятная очередь работ и честная граница того, что не входит в ведение.",
  path: "/approach",
});

const own = [
  "Стратегия, семантика и карта страниц",
  "Технический разбор и ТЗ на правки",
  "Проверка, что правки попали на сайт",
  "Приоритеты на месяц и короткий отчёт",
];

const extra = [
  "Пакет ссылок",
  "Производство текстов",
  "Вёрстка и новые модули сайта",
];

export default function ApproachPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Главная" }, { label: "Подход" }]}
        title="Работаю лично — процесс остаётся прозрачным"
        lead="SEO веду сам: от спроса и структуры до контроля внедрения. Дизайн, вёрстку и пакеты ссылок не выдаю за свою абонентку."
      />
      <section className="px-4 py-8 sm:px-8">
        <div className="mx-auto grid max-w-[1200px] gap-4 lg:grid-cols-2">
          <article className="rounded-[var(--radius)] bg-accent p-7 text-white sm:p-10">
            <h2 className="font-display text-3xl tracking-tight">Что делаю сам</h2>
            <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-white/80">
              {own.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="rounded-[var(--radius)] border border-line bg-white p-7 text-ink sm:p-10">
            <h2 className="font-display text-3xl tracking-tight">Что считается отдельно</h2>
            <ul className="mt-6 space-y-3 text-[15px] leading-relaxed">
              {extra.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed">
              Если разработчика нет, говорю об этом до старта, а не в середине месяца.
            </p>
          </article>
        </div>
      </section>
      <section className="px-4 py-12 sm:px-8">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="font-display text-3xl tracking-tight text-ink sm:text-4xl">Как выглядит очередь работ</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {workStages.map((stage, index) => (
              <li key={stage.title} className="rounded-[var(--radius)] border border-line bg-surface p-7">
                <p className="font-display text-sm text-accent">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-display text-2xl text-ink">{stage.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{stage.text}</p>
              </li>
            ))}
          </ol>
          <Link href="/services" className="mt-8 inline-flex text-sm font-medium text-accent underline underline-offset-4">
            Смотреть форматы и цены
          </Link>
        </div>
      </section>
      <TalkCta />
    </>
  );
}
