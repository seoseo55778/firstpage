export function SectionHeading({
  title,
  lead,
  light = false,
}: {
  title: string;
  lead?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <h2
        className={
          light
            ? "font-display text-3xl leading-tight tracking-tight text-white sm:text-4xl"
            : "font-display text-3xl leading-tight tracking-tight text-ink sm:text-4xl"
        }
      >
        {title}
      </h2>
      {lead ? (
        <p className={light ? "mt-4 text-base leading-relaxed text-white/75 sm:text-lg" : "mt-4 text-base leading-relaxed text-muted sm:text-lg"}>
          {lead}
        </p>
      ) : null}
    </div>
  );
}
