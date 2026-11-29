import { BriefForm } from "@/components/brief-form";
import { PageHero } from "@/components/page-hero";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Бриф",
  description:
    "Короткий бриф на SEO, аудит или GEO. Сообщение открывается в Telegram, на сайте не хранится.",
  path: "/brief",
});

const after = [
  "Я читаю четыре поля и отвечаю в Telegram сам.",
  "Если формата ещё не видно, скажу, с чего начать: аудит, ведение или GEO.",
  "Если задаче нужен разработчик или пакет текстов, это будет ясно до старта.",
];

export default function BriefPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Главная" }, { label: "Бриф" }]}
        title="Расскажите, что происходит с сайтом"
        lead="Четыре поля — чтобы я понял контекст до первого сообщения."
      />
      <section className="px-4 pb-20 sm:px-8">
        <div className="mx-auto grid max-w-[1200px] items-start gap-6 lg:grid-cols-[minmax(0,640px)_1fr]">
          <BriefForm />
          <aside className="rounded-[var(--radius)] bg-accent p-7 text-white sm:p-8">
            <h2 className="font-display text-2xl">Что будет после отправки</h2>
            <ol className="mt-5 space-y-4 text-[15px] leading-relaxed text-white/80">
              {after.map((item, index) => (
                <li key={item} className="grid grid-cols-[auto_1fr] gap-3">
                  <span className="font-display text-yellow">{String(index + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>
    </>
  );
}
