"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export interface CurtainStage {
  label: string;
  content: ReactNode;
}

interface CurtainProps {
  stages: CurtainStage[];
  skipLabel: string;
  /** With reduced motion: show only the stage at this index. Omit to stack all of them. */
  still?: number;
}

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** A screen that stays in place while each stage lifts away to reveal the next one. */
export function Curtain({ stages, skipLabel, still }: CurtainProps) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const count = stages.length;

  const step = () => window.innerHeight * 0.85;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-layer]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const draw = () => {
      if (reduced.matches) {
        layers.forEach((layer) => {
          layer.style.clipPath = "";
          layer.inert = false;
        });
        return;
      }
      const p = Math.max(0, -el.getBoundingClientRect().top / step());
      const current = Math.min(count - 1, Math.round(p));
      layers.forEach((layer, i) => {
        const out = i < count - 1 ? clamp((p - i - 0.08) / 0.84) : 0;
        layer.style.clipPath = `inset(0 0 ${out * 100}% 0)`;
        layer.inert = i !== current;
      });
      setActive(current);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, [count]);

  const goTo = (i: number) => {
    const el = root.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + i * step(), behavior: "smooth" });
  };

  const skip = () => {
    const el = root.current;
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().bottom + window.scrollY - 64, behavior: "smooth" });
  };

  return (
    <section
      ref={root}
      className={`curtain ${still === undefined ? "curtain-all" : ""}`}
      style={{ height: `calc(100svh + ${(count - 1) * 85}svh)` }}
    >
      <div className="curtain-pin">
        <div className="curtain-stage">
          {stages.map((stage, i) => (
            <div
              key={stage.label}
              data-layer
              className={`curtain-layer ${still !== undefined && still !== i ? "curtain-optional" : ""}`}
              style={{ zIndex: count - i }}
            >
              {stage.content}
            </div>
          ))}
        </div>
        <div className="curtain-tabs">
          {stages.map((stage, i) => (
            <button
              key={stage.label}
              type="button"
              onClick={() => goTo(i)}
              aria-current={active === i ? "step" : undefined}
            >
              {stage.label}
            </button>
          ))}
          <button type="button" onClick={skip} className="curtain-skip">
            {skipLabel} ↓
          </button>
        </div>
      </div>
    </section>
  );
}
