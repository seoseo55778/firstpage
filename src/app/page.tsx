import { CaseCard } from "@/components/case-card";
import { Faq } from "@/components/faq";
import { ProjectDirections } from "@/components/project-directions";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { TalkCta } from "@/components/talk-cta";
import { postsByDate } from "@/content/posts";
import { services } from "@/content/services";
import { cases, site, stages } from "@/content/site";
import { formatDate } from "@/lib/format";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? site.url;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  description: site.hero.lead,
  url: siteUrl,
  sameAs: [site.telegram, site.instagram],
  image: `${siteUrl}/gordei.webp`,
  knowsAbout: ["SEO", "поисковая оптимизация", "контент-стратегия", "техническое SEO"],
};

export default function Home() {
  const [featured, ...rest] = cases;
  const posts = postsByDate().slice(0, 3);

  return (
    <div id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="px-4 pb-16 pt-28 sm:px-8 sm:pt-36">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h1 className="max-w-xl font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-6xl">
              SEO, из которого приходят заявки
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{site.hero.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/brief"
                className="inline-flex h-14 items-center justify-center rounded-full bg-accent px-8 text-base font-medium text-white transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Обсудить задачу
              </Link>
              <Link
                href="/cases"
                className="inline-flex h-14 items-center justify-center rounded-full border border-ink px-8 text-base text-ink transition hover:bg-ink hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Посмотреть кейсы
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="relative overflow-hidden rounded-[var(--radius)] border border-line bg-white p-3 sm:ml-8 sm:p-4">
              <Image
                src="/gordei.webp"
                alt={`${site.name}, SEO-специалист`}
                width={811}
                height={745}
                priority
                className="h-auto w-full rounded-[1.1rem] object-cover"
              />
            </div>
            <p className="relative mt-4 max-w-sm text-sm leading-relaxed text-muted sm:ml-8">
              Гордей Гежа. Отвечаю на сообщения сам и веду проект от семантики до отчёта.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 pb-4 sm:px-8" aria-label="Результаты из кейсов">
        <div className="mx-auto grid max-w-[1200px] items-end gap-8 rounded-[var(--radius)] border border-line bg-white px-6 py-8 sm:px-10 sm:py-10 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <p className="font-display text-6xl tracking-tight text-accent sm:text-7xl">×3,8</p>
            <p className="mt-3 max-w-sm text-base leading-snug text-ink">Органический трафик дилера оборудования</p>
            <Link href="/cases/telecom" className="mt-4 inline-flex text-sm font-medium text-accent underline underline-offset-4">
              Смотреть кейс
            </Link>
          </div>
          <div className="grid gap-6 border-t border-line pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <p className="font-display text-4xl tracking-tight text-ink">+170%</p>
              <p className="mt-2 text-sm leading-snug text-muted">Оформленные заявки на том же проекте</p>
            </div>
            <div>
              <p className="font-display text-4xl tracking-tight text-ink">×8</p>
              <p className="mt-2 text-sm leading-snug text-muted">Органический трафик магазина оборудования</p>
              <Link href="/cases/paint" className="mt-3 inline-flex text-sm font-medium text-accent underline underline-offset-4">
                Смотреть кейс
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ProjectDirections />

      <section id="skills" className="px-4 py-8 sm:px-8">
        <div className="mx-auto max-w-[1200px]">
          <SectionHeading
            title="Как устроен SEO-проект"
            lead="Это этапы одного ведения, а не отдельные продукты. Каждая карточка открывает формат SEO."
          />
          <div className="mt-8 grid gap-3 md:grid-cols-6">
            {stages.map((stage, index) => (
              <Link
                key={stage.n}
                href="/services/seo"
                className={`rounded-[var(--radius)] border border-line bg-white p-6 transition hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${index < 2 ? "md:col-span-3" : "md:col-span-2"}`}
              >
                <p className="font-display text-sm text-accent">{stage.n}</p>
                <h3 className="mt-3 font-display text-2xl tracking-tight text-ink">{stage.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{stage.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="cases" className="px-4 py-16 sm:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading title="Кейсы, где видна моя зона работы" lead="Цифры из проектов. Если работа шла через агентство, здесь только то, что делал я." />
            <Link href="/cases" className="text-sm font-medium text-accent underline underline-offset-4">
              Все проекты
            </Link>
          </div>
          <div className="mt-8 grid items-start gap-4 lg:grid-cols-12">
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
        </div>
      </section>

      <section className="px-4 py-8 sm:px-8">
        <div className="mx-auto grid max-w-[1200px] gap-6 rounded-[var(--radius)] border border-line bg-surface p-6 sm:p-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-medium text-accent">Подход</p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-ink sm:text-4xl">
              Работаю лично — процесс остаётся прозрачным
            </h2>
          </div>
          <div className="space-y-4 text-[15px] leading-relaxed text-muted">
            <p>Стратегию, семантику, технику, страницы и контроль внедрения веду сам. Отчёт говорит, что сделано, что изменилось и что дальше.</p>
            <p>Ссылки, тексты пакетом и вёрстка считаются отдельно. Если разработчика нет, говорю об этом до старта.</p>
            <Link href="/approach" className="inline-flex text-sm font-medium text-accent underline underline-offset-4">
              Как проходит проект
            </Link>
          </div>
        </div>
      </section>

      <section id="prices" className="px-4 py-16 sm:px-8">
        <div className="mx-auto max-w-[1200px]">
          <SectionHeading
            title="Выберите формат работы"
            lead="Аудит — чтобы понять объём. SEO — чтобы вести поиск. GEO — чтобы факты о компании было видно в ответах нейросетей."
          />
          <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <Faq />

      <section className="px-4 py-8 sm:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading title="Коротко о поиске для малого бизнеса" />
            <Link href="/blog" className="text-sm font-medium text-accent underline underline-offset-4">
              Все материалы
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="flex h-full flex-col rounded-[var(--radius)] border border-line bg-surface p-6 transition hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <p className="text-sm text-muted">
                  {formatDate(post.date)} · {post.reading}
                </p>
                <h3 className="mt-4 font-display text-xl leading-tight text-ink">{post.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{post.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <TalkCta />
    </div>
  );
}
