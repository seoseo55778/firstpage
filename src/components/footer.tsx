import { services } from "@/content/services";
import { site } from "@/content/site";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const email = "geja.gor@yandex.ru";

const siteLinks = [
  { href: "/cases", label: "Кейсы" },
  { href: "/blog", label: "Блог" },
  { href: "/approach", label: "Подход" },
  { href: "/brief", label: "Бриф" },
];

export function Footer() {
  return (
    <footer className="bg-accent-hover text-white">
      <div className="mx-auto max-w-[1200px] px-4 pb-44 pt-16 sm:px-8 sm:pb-16 sm:pt-20">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl tracking-tight sm:text-5xl">Есть задача по сайту?</h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            Расскажите, что происходит с сайтом. Я сам посмотрю вводные и подскажу, с чего лучше начать.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/brief"
              className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-ink transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Заполнить бриф
            </Link>
            <a
              href={site.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/40 px-6 text-sm text-white transition hover:bg-white hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Написать в Telegram
            </a>
          </div>
        </div>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-xl">{site.name}</p>
            <p className="mt-2 text-sm text-white/70">SEO для малого бизнеса</p>
            <a
              href={`mailto:${email}`}
              className="mt-4 block text-sm underline decoration-white/30 underline-offset-4 hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {email}
            </a>
            <a
              href={site.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex text-sm underline decoration-white/30 underline-offset-4 hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {site.telegramHandle}
            </a>
          </div>
          <div>
            <p className="text-sm text-white/60">Рабочее время</p>
            <p className="mt-3 text-sm leading-relaxed">Пн–Пт, 9:00–18:00 по Москве</p>
          </div>
          <div>
            <p className="text-sm text-white/60">Услуги</p>
            <ul className="mt-3 space-y-2 text-sm">
              {services.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/services/${item.slug}`}
                    className="underline decoration-transparent underline-offset-4 hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {item.menuTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm text-white/60">Сайт</p>
            <ul className="mt-3 space-y-2 text-sm">
              {siteLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="underline decoration-transparent underline-offset-4 hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="order-2 text-sm text-white/70 sm:order-1">Гордей Гежа © 2026</p>
          <Link
            href="/brief"
            className="group order-1 flex items-center gap-3 self-end focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:order-2"
          >
            <span className="text-sm">
              Обсудим задачу?
              <ArrowUpRight
                size={14}
                className="ml-1 inline transition motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                aria-hidden
              />
            </span>
            <span className="relative h-16 w-16 shrink-0 sm:h-[92px] sm:w-[92px]">
              <span className="absolute inset-2 rounded-full bg-white sm:inset-2.5" aria-hidden />
              <Image
                src="/sonic-full.webp"
                alt=""
                width={694}
                height={934}
                className="absolute -top-2 left-1/2 h-[68px] w-auto -translate-x-1/2 transition motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:-rotate-6 sm:-top-3 sm:h-[88px]"
              />
            </span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
