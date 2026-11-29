import { tools } from "@/content/site";

function ToolTag({ tool, index }: { tool: (typeof tools)[number]; index: number }) {
  const light = index % 2 === 1;
  return (
    <span
      tabIndex={0}
      className={
        light
          ? "tool-tag inline-flex items-center rounded-full border-2 border-ink bg-white px-6 py-3.5 text-base font-semibold text-ink sm:px-8 sm:py-4 sm:text-lg"
          : "tool-tag inline-flex items-center rounded-full border-2 border-ink bg-accent-hover px-6 py-3.5 text-base font-semibold text-white sm:px-8 sm:py-4 sm:text-lg"
      }
    >
      {tool.name}
    </span>
  );
}

export function ToolsGrid() {
  return (
    <section id="stack" aria-label="Мой рабочий стек" className="band-lime px-4 py-20 sm:px-8">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="font-display text-4xl tracking-tight text-ink sm:text-5xl">
          Мой рабочий стек
        </h2>
        <div className="mt-12 flex w-full flex-wrap items-center justify-start gap-x-4 gap-y-3 sm:gap-x-5 sm:gap-y-4">
          {tools.map((tool, index) => (
            <ToolTag key={tool.name} tool={tool} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
