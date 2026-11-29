"use client";

import { site } from "@/content/site";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

const email = "geja.gor@yandex.ru";

export function SonicFeedbackButton() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? window.scrollY / max : 0;
      setVisible(ratio >= 0.3);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLElement>("button, a")?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const wasOpen = useRef(false);
  useEffect(() => {
    if (wasOpen.current && !open) buttonRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  function onPanelKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab" || !panelRef.current) return;
    const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>("a, button"));
    const first = items[0];
    const last = items[items.length - 1];
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  if (!visible && !open) return null;

  const fade = reduced ? { opacity: 0 } : { opacity: 0, y: 10 };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-label="Обсудить задачу"
        aria-expanded={open}
        aria-controls="sonic-feedback"
        onClick={() => setOpen((value) => !value)}
        className={`sonic-feedback-button fixed z-[80] h-16 w-16 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:h-[72px] sm:w-[72px] ${open ? "max-sm:hidden" : ""}`}
        style={{
          right: 24,
          bottom: "calc(5.75rem + env(safe-area-inset-bottom))",
        }}
      >
        <span className="sonic-face-crop" aria-hidden="true">
          {/* Same crop as before, drawn 5px inside the circle so the face is about 12–14% smaller. */}
          <span className="sonic-face-inset">
            <img src="/sonic-full.webp" alt="" className="sonic-face-image" />
          </span>
        </span>
      </button>
      <style>{`
        .sonic-face-crop {
          position: relative;
          display: block;
          width: 100%;
          height: 100%;
          overflow: hidden;
          border-radius: 9999px;
          background: #ffffff;
          box-shadow: 0 0 0 1.5px #1a6b45, 0 10px 24px rgba(17, 17, 17, 0.16);
        }
        .sonic-face-inset {
          position: absolute;
          inset: 5px;
          overflow: hidden;
          border-radius: 9999px;
        }
        .sonic-face-image {
          position: absolute;
          width: 165.2%;
          height: auto;
          max-width: none;
          left: -32.6%;
          top: 0;
          filter: brightness(1.12) saturate(1.15) contrast(1.04);
          transform-origin: 50% 22.5%;
          transition: transform 200ms ease;
        }
        .sonic-feedback-button:hover .sonic-face-image,
        .sonic-feedback-button:focus-visible .sonic-face-image {
          transform: scale(1.03);
        }
        @media (prefers-reduced-motion: reduce) {
          .sonic-face-image {
            transition: none;
          }
          .sonic-feedback-button:hover .sonic-face-image,
          .sonic-feedback-button:focus-visible .sonic-face-image {
            transform: none;
          }
        }
      `}</style>
      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[75]"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setOpen(false);
            }}
          >
            <motion.div
              ref={panelRef}
              id="sonic-feedback"
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              onKeyDown={onPanelKeyDown}
              onMouseDown={(event) => event.stopPropagation()}
              initial={fade}
              animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={fade}
              transition={{ duration: reduced ? 0.01 : 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-0 bottom-0 rounded-t-3xl bg-white p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-ink shadow-[0_-12px_40px_rgba(17,17,17,0.12)] sm:inset-x-auto sm:bottom-[calc(11rem+env(safe-area-inset-bottom))] sm:right-6 sm:w-[340px] sm:rounded-3xl sm:p-6 sm:pb-6 sm:shadow-[0_18px_40px_rgba(17,17,17,0.14)]"
            >
              <div className="flex items-start justify-between gap-4">
                <h2 id={titleId} className="font-display text-2xl tracking-tight">
                  Обсудим задачу?
                </h2>
                <button
                  type="button"
                  aria-label="Закрыть"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <X size={18} />
                </button>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">Выберите удобный способ связи.</p>
              <div className="mt-5 flex flex-col gap-2">
                <Link
                  href="/brief"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-accent text-sm font-medium text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Заполнить бриф
                </Link>
                <a
                  href={site.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-line text-sm text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Написать в Telegram
                </a>
              </div>
              <div className="mt-5 space-y-1 text-sm text-muted">
                <a href={`mailto:${email}`} className="block text-ink underline underline-offset-4">
                  {email}
                </a>
                <p>Пн–Пт, 9:00–18:00 по Москве</p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
