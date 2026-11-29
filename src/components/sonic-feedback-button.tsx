"use client";

import { site } from "@/content/site";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronUp, Mail, Phone, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

const email = "geja.gor@yandex.ru";

export function SonicFeedbackButton() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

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
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const wasOpen = useRef(false);
  useEffect(() => {
    if (wasOpen.current && !open) buttonRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  if (!visible && !open) return null;

  return (
    <div
      ref={rootRef}
      className="sonic-dock"
      style={{
        right: 24,
        bottom: "calc(5.75rem + env(safe-area-inset-bottom))",
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-label={open ? "Закрыть" : "Связаться"}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className={`sonic-feedback-button h-16 w-16 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:h-[72px] sm:w-[72px] ${open ? "is-open" : ""}`}
      >
        {open ? (
          <X size={26} strokeWidth={2.25} />
        ) : (
          <span className="sonic-face-crop" aria-hidden="true">
            <span className="sonic-face-inset">
              <img src="/sonic-full.webp" alt="" className="sonic-face-image" />
            </span>
          </span>
        )}
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            id={menuId}
            role="group"
            aria-label="Способы связи"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: reduced ? 0.01 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="sonic-actions"
          >
            <button
              type="button"
              className="sonic-action sonic-action--up"
              aria-label="Наверх"
              onClick={() => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })}
            >
              <ChevronUp size={26} strokeWidth={2.6} />
            </button>
            <a
              href={site.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="sonic-action sonic-action--tg"
              aria-label="Написать в Telegram"
            >
              <TelegramIcon />
            </a>
            <a href={`mailto:${email}`} className="sonic-action sonic-action--mail" aria-label={`Написать на ${email}`}>
              <Mail size={22} strokeWidth={2.1} />
            </a>
            <a href="/brief" className="sonic-action sonic-action--phone" aria-label="Оставить номер для звонка">
              <Phone size={22} strokeWidth={2.1} />
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <style>{`
        .sonic-dock {
          position: fixed;
          z-index: 80;
          display: flex;
          flex-direction: column-reverse;
          align-items: center;
        }
        .sonic-feedback-button {
          border: 0;
          padding: 0;
          background: transparent;
          cursor: pointer;
          color: #fff;
        }
        .sonic-feedback-button.is-open {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: #424242;
          box-shadow: 0 10px 24px rgba(17, 17, 17, 0.18);
        }
        .sonic-actions {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          margin-bottom: 18px;
        }
        body:has(.sonic-feedback-button.is-open) .scroll-top {
          visibility: hidden !important;
          pointer-events: none !important;
        }
        .sonic-action {
          display: inline-flex;
          width: 52px;
          height: 52px;
          align-items: center;
          justify-content: center;
          border: 0;
          border-radius: 999px;
          color: #fff;
          box-shadow: 0 8px 18px rgba(17, 17, 17, 0.16);
          cursor: pointer;
          transition: transform 180ms ease;
        }
        .sonic-action:hover {
          transform: translateY(-2px);
        }
        .sonic-action:focus-visible {
          outline: 2px solid #1a6b45;
          outline-offset: 3px;
        }
        .sonic-action--up {
          width: 44px;
          height: 28px;
          margin-bottom: 4px;
          background: transparent;
          color: #9a9a9a;
          box-shadow: none;
        }
        .sonic-action--up:hover {
          color: #6f6f6f;
          transform: none;
        }
        .sonic-action--tg { background: #22bdf1; }
        .sonic-action--mail { background: #787878; }
        .sonic-action--phone { background: #ff21a2; }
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
        @media (min-width: 640px) {
          .sonic-action {
            width: 56px;
            height: 56px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .sonic-face-image,
          .sonic-action {
            transition: none;
          }
          .sonic-feedback-button:hover .sonic-face-image,
          .sonic-feedback-button:focus-visible .sonic-face-image,
          .sonic-action:hover {
            transform: none;
          }
        }
      `}</style>
    </div>
  );
}

function TelegramIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z" />
    </svg>
  );
}
