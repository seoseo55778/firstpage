import type { CaseStudy } from "@/content/site";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function CaseCard({
  item,
  featured = false,
}: {
  item: CaseStudy;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/cases/${item.slug}`}
      className={cn(
        "group flex h-full flex-col rounded-[var(--radius)] p-6 transition duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:p-8",
        featured ? "bg-accent text-white" : "border border-line bg-surface text-ink",
      )}
    >
      <p className={featured ? "text-sm text-white/70" : "text-sm text-muted"}>{item.niche}</p>
      <h3 className="mt-3 font-display text-2xl leading-tight tracking-tight sm:text-3xl">{item.title}</h3>
      <p className={cn("mt-4 text-[15px] leading-relaxed", featured ? "text-white/80" : "text-muted")}>
        {item.summary}
      </p>
      <p className={cn("mt-4 line-clamp-2 text-sm leading-relaxed", featured ? "text-white/75" : "text-[#3d453f]")}>
        Моя зона: {item.work[0]}
      </p>
      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
        {item.results.slice(0, 3).map((result) => (
          <p key={result.label}>
            <span className="block font-display text-2xl">{result.value}</span>
            <span className={cn("text-sm", featured ? "text-white/70" : "text-muted")}>{result.label}</span>
          </p>
        ))}
      </div>
      <span className={cn("mt-6 text-sm font-medium", featured ? "text-yellow" : "text-accent")}>
        Открыть кейс
      </span>
    </Link>
  );
}
