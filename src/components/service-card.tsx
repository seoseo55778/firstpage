import type { Service } from "@/content/services";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function ServiceCard({ service }: { service: Service }) {
  const filled = service.slug === "seo";
  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-[var(--radius)] border p-6 sm:p-8",
        filled ? "border-accent bg-accent text-white" : "border-line bg-white text-ink",
      )}
    >
      <p className={cn("text-sm", filled ? "text-white/70" : "text-muted")}>{service.term}</p>
      <h3 className="mt-3 font-display text-2xl tracking-tight sm:text-3xl">{service.menuTitle}</h3>
      <p className="mt-4 font-display text-3xl tracking-tight">от {service.price}</p>
      <p className={cn("mt-4 text-sm leading-relaxed", filled ? "text-white/80" : "text-muted")}>{service.menuLead}</p>
      <p className="mt-5 text-sm font-medium">Кому подходит</p>
      <ul className="mt-2 space-y-1.5 text-sm leading-relaxed">
        {service.forWhom.slice(0, 2).map((item) => (
          <li key={item} className={filled ? "text-white/80" : "text-muted"}>
            {item}
          </li>
        ))}
      </ul>
      <p className={cn("mt-4 text-sm", filled ? "text-white/70" : "text-muted")}>Не входит: {service.excludes[0]}</p>
      <Link
        href={`/services/${service.slug}`}
        className={cn(
          "mt-6 inline-flex h-11 w-full items-center justify-center rounded-full text-sm font-medium transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-fit sm:px-5",
          filled ? "bg-white text-ink focus-visible:outline-white" : "bg-accent text-white focus-visible:outline-accent",
        )}
      >
        Подробнее
      </Link>
    </article>
  );
}
