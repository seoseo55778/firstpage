"use client";

import { projectDirections, type ProjectDirection } from "@/content/site";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const spots: Record<string, "lg" | "md" | "sm"> = {
  industrial: "lg",
  construction: "sm",
  ecommerce: "lg",
  telecom: "md",
  auto: "sm",
  finance: "sm",
  hotels: "sm",
  legal: "lg",
};

function Face({
  item,
  side,
  hidden,
}: {
  item: ProjectDirection;
  side: "front" | "back";
  hidden: boolean;
}) {
  return (
    <div className={side === "front" ? "directions-face" : "directions-face directions-face--back"} aria-hidden={hidden} inert={hidden ? true : undefined}>
      <p className="text-sm text-muted">{side === "front" ? "Сфера" : "Что делал я"}</p>
      <h3 className="mt-2 font-display tracking-tight text-ink">{item.label}</h3>
      {side === "front" ? (
        <p className="mt-3 text-[15px] leading-relaxed text-muted">{item.description}</p>
      ) : (
        <p className="mt-3 text-[15px] leading-relaxed text-muted">
          {item.work ?? "Отдельный кейс по этой сфере на сайте не публиковал."}
        </p>
      )}
      {side === "front" && !item.href ? (
        <p className="mt-3 text-sm leading-relaxed text-muted">Отдельный кейс по этой сфере на сайте не публиковал.</p>
      ) : null}
      {item.metrics.length > 0 ? (
        <ul className="directions-metrics text-ink">
          {item.metrics.slice(0, 2).map((metric) => (
            <li key={metric}>{metric}</li>
          ))}
        </ul>
      ) : null}
      {item.href ? (
        <Link href={item.href} className="directions-link">
          {side === "front" ? "Смотреть кейс" : "Открыть кейс"}
          <ArrowRight size={16} aria-hidden />
        </Link>
      ) : null}
    </div>
  );
}

export function ProjectDirections() {
  const [active, setActive] = useState(0);
  const [turn, setTurn] = useState(0);
  const [front, setFront] = useState<ProjectDirection>(projectDirections[0]);
  const [back, setBack] = useState<ProjectDirection>(projectDirections[0]);
  const [reduced, setReduced] = useState(false);
  const activeRef = useRef(0);
  const turnRef = useRef(0);
  const animating = useRef(false);
  const pending = useRef<number | null>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  function finish() {
    if (!animating.current) return;
    animating.current = false;
    if (timer.current) window.clearTimeout(timer.current);
    const item = projectDirections[activeRef.current];
    setFront(item);
    setBack(item);
    const next = pending.current;
    pending.current = null;
    if (next !== null && next !== activeRef.current) startFlip(next);
  }

  function startFlip(index: number) {
    const item = projectDirections[index];
    animating.current = true;
    activeRef.current = index;
    setActive(index);
    if (turnRef.current === 0) {
      setBack(item);
      turnRef.current = 180;
      setTurn(180);
    } else {
      setFront(item);
      turnRef.current = 0;
      setTurn(0);
    }
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(finish, 900);
  }

  function select(index: number) {
    if (reduced) {
      pending.current = null;
      animating.current = false;
      activeRef.current = index;
      turnRef.current = 0;
      setActive(index);
      setTurn(0);
      setFront(projectDirections[index]);
      setBack(projectDirections[index]);
      return;
    }
    if (index === activeRef.current && !animating.current) return;
    if (animating.current) {
      pending.current = index === activeRef.current ? null : index;
      return;
    }
    startFlip(index);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const last = projectDirections.length - 1;
    let next = activeRef.current;
    if (event.key === "ArrowRight") next = next === last ? 0 : next + 1;
    else if (event.key === "ArrowLeft") next = next === 0 ? last : next - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;
    event.preventDefault();
    select(next);
    document.getElementById(`direction-${projectDirections[next].id}`)?.focus();
  }

  return (
    <section id="spheres" className="directions px-4 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="directions-heading max-w-xl font-display text-3xl tracking-tight text-ink sm:text-4xl">
          Где уже вёл поиск
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          Выберите сферу: покажу проект и результат, если по нему есть опубликованный кейс.
        </p>
        <div className="directions-stage mt-10">
          <div
            className="directions-orbit"
            role="tablist"
            aria-label="Направления проектов"
            onKeyDown={onKeyDown}
          >
            {projectDirections.map((item, index) => {
              const size = spots[item.id] ?? "sm";
              const selected = index === active;
              return (
                <button
                  key={item.id}
                  id={`direction-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="direction-panel"
                  tabIndex={selected ? 0 : -1}
                  className={`dir-btn dir-btn--${size} dir-btn--${item.id}`}
                  style={{
                    ["--i" as string]: index,
                    ["--dir-accent" as string]: item.accent,
                    ["--dir-ink" as string]: item.accentInk,
                  }}
                  onClick={() => select(index)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="directions-card-slot" id="direction-panel" role="tabpanel" aria-labelledby={`direction-${projectDirections[active].id}`}>
            <div
              className="directions-flip"
              style={{ transform: reduced ? "none" : `rotateY(${turn}deg)` }}
              onTransitionEnd={(event) => {
                if (event.target !== event.currentTarget) return;
                if (event.propertyName !== "transform") return;
                finish();
              }}
            >
              <Face item={front} side="front" hidden={turn === 180} />
              <Face item={back} side="back" hidden={turn !== 180} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
