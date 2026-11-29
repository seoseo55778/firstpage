import { Crumbs } from "@/components/crumbs";

export function PageHero({
  crumbs,
  title,
  lead,
  children,
}: {
  crumbs: { href?: string; label: string }[];
  title: string;
  lead: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="page-hero px-4 pb-14 pt-28 sm:px-8 sm:pb-20 sm:pt-36">
      <div className="mx-auto max-w-[1200px]">
        <Crumbs items={crumbs} />
        <h1 className="max-w-4xl font-display text-4xl leading-[0.95] tracking-tight text-ink sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{lead}</p>
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}
