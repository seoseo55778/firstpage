"use client";

import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const email = "geja.gor@yandex.ru";

const links = [
  { href: "/services", label: "Услуги" },
  { href: "/cases", label: "Кейсы" },
  { href: "/blog", label: "Блог" },
  { href: "/approach", label: "Подход" },
  { href: "/brief", label: "Бриф" },
];

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="bg-accent-hover text-white">
        <div className="mx-auto flex h-9 max-w-[1200px] items-center justify-between gap-3 px-4 text-[13px] sm:px-8">
          <p className="shrink-0">Пн–Пт: 9:00–18:00 (МСК)</p>
          <div className="flex min-w-0 items-center gap-4">
            <a
              href={site.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center underline decoration-transparent underline-offset-4 hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Telegram
            </a>
            <a
              href={`mailto:${email}`}
              className="hidden h-9 items-center underline decoration-transparent underline-offset-4 hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:inline-flex"
            >
              {email}
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-line bg-white">
        <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-4 px-4 sm:h-16 sm:px-8">
          <Link
            href="/"
            className="font-display text-lg tracking-tight text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {site.name}
          </Link>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Основное меню">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                className={cn(
                  "text-sm text-muted underline decoration-transparent underline-offset-4 transition-colors hover:text-ink hover:decoration-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
                  isCurrent(pathname, item.href) && "font-medium text-ink decoration-ink",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link
              href="/brief"
              className="tg-btn hidden h-10 items-center rounded-full px-5 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:inline-flex"
            >
              Обсудить задачу
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:hidden"
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Мобильное меню"
          className="fixed inset-x-0 bottom-0 top-[92px] overflow-y-auto border-t border-line bg-white px-4 py-4 sm:top-[100px] lg:hidden"
        >
          <div className="mx-auto flex max-w-[1200px] flex-col">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex min-h-11 items-center border-b border-line text-base text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                  isCurrent(pathname, item.href) && "font-medium",
                )}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={`mailto:${email}`}
              className="flex min-h-11 items-center border-b border-line text-base text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {email}
            </a>
            <a
              href={site.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center border-b border-line text-base text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Telegram
            </a>
            <Link
              href="/brief"
              onClick={() => setOpen(false)}
              className="tg-btn mt-4 inline-flex h-12 items-center justify-center rounded-full text-base font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Обсудить задачу
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
