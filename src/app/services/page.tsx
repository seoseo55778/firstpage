import { PageHero } from "@/components/page-hero";
import { ServiceCard } from "@/components/service-card";
import { TalkCta } from "@/components/talk-cta";
import { services } from "@/content/services";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Услуги",
  description:
    "Три формата работы: экспресс-аудит за 7 дней, SEO-ведение и GEO. Стартовые суммы и состав работ без скрытого штата.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Главная" }, { label: "Услуги" }]}
        title="Выберите формат работы"
        lead="Можно начать с разбора сайта, подключить SEO-ведение или отдельно разобрать видимость компании в ответах нейросетей. Без услуг, которые вам не нужны."
      />
      <section className="px-4 pb-8 sm:px-8">
        <div className="mx-auto grid max-w-[1200px] items-stretch gap-4 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>
      <TalkCta />
    </>
  );
}
