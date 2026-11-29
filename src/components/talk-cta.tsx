import { site } from "@/content/site";
import Link from "next/link";

export function TalkCta({
  title = "Расскажите, что происходит с сайтом",
  text = "Напишите, что за сайт и какой результат нужен. Отвечаю сам.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="px-4 py-16 sm:px-8">
      <div className="mx-auto max-w-[1200px] rounded-[var(--radius)] bg-accent px-6 py-12 text-white sm:px-12 sm:py-16">
        <h2 className="max-w-xl font-display text-3xl tracking-tight sm:text-5xl">{title}</h2>
        <p className="mt-4 max-w-lg text-lg text-white/75">{text}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/brief"
            className="inline-flex h-14 items-center justify-center rounded-full bg-yellow px-8 text-base font-medium text-ink transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Отправить бриф
          </Link>
          <a
            href={site.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center justify-center rounded-full border border-white/40 px-8 text-base text-white transition hover:bg-white hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Написать в Telegram
          </a>
        </div>
      </div>
    </section>
  );
}
