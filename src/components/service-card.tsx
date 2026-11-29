import type { Service } from "@/content/services";
import { cn } from "@/lib/utils";
import Link from "next/link";

const tone = {
  audit: "bg-yellow text-ink",
  seo: "bg-accent text-white",
  geo: "bg-blue text-white",
} as const;

export function ServiceCard({ service }: { service: Service }) {
  const key = service.slug as keyof typeof tone;
  const light = service.slug === "audit";
  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-[var(--radius)] p-6 sm:p-8",
        tone[key] ?? "bg-surface text-ink",
        service.slug === "seo" && "lg:-translate-y-3",
      )}
    >
      <p className={cn("text-sm", light ? "text-ink/70" : "text-white/70")}>{service.term}</p>
      <h3 className="mt-3 font-display text-2xl tracking-tight sm:text-3xl">{service.menuTitle}</h3>
      <p className="mt-4 font-display text-3xl tracking-tight">от {service.price}</p>
      <p className={cn("mt-4 text-sm leading-relaxed", light ? "text-ink/80" : "text-white/80")}>{service.menuLead}</p>
      <p className={cn("mt-5 text-sm font-medium", light ? "text-ink" : "text-white")}>Кому подходит</p>
      <ul className="mt-2 space-y-1.5 text-sm leading-relaxed">
        {service.forWhom.slice(0, 2).map((item) => (
          <li key={item} className={light ? "text-ink/80" : "text-white/80"}>
            {item}
          </li>
        ))}
      </ul>
      <p className={cn("mt-4 text-sm", light ? "text-ink/70" : "text-white/70")}>Не входит: {service.excludes[0]}</p>
      <Link
        href={`/services/${service.slug}`}
        className={cn(
          "mt-6 inline-flex h-11 w-full items-center justify-center rounded-full text-sm font-medium transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-fit sm:px-5",
          light ? "bg-ink text-white focus-visible:outline-ink" : "bg-white text-ink focus-visible:outline-white",
        )}
      >
        Подробнее
      </Link>
    </article>
  );
}
