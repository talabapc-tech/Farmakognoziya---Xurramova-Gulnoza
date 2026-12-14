"use client";

import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

function reducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Sahifa ochilganda `.reveal` elementlari ekranga kirganda ochiladi (scroll animatsiyasi). */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!("IntersectionObserver" in window) || reducedMotion()) {
      els.forEach((e) => e.classList.add("in-view"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in-view");
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}

/** Raqam asta-sekin o'sib boradi. */
export function CountUp({ value, from, duration = 700 }: { value: number; from?: number; duration?: number }) {
  const [shown, setShown] = useState(from ?? value);
  const prev = useRef(from ?? value);

  useEffect(() => {
    if (reducedMotion() || prev.current === value) {
      setShown(value);
      prev.current = value;
      return;
    }
    const start = prev.current;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setShown(Math.round(start + (value - start) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
      else prev.current = value;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);

  return <>{shown}</>;
}

/** Yaxshi natija uchun rangli qog'ozlar yog'adi. */
export function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        id: i,
        x: Math.round(Math.random() * 100),
        d: (2.2 + Math.random() * 1.6).toFixed(2),
        dl: (Math.random() * 0.6).toFixed(2),
        c: ["#1c6fe8", "#e08a00", "#17803d", "#5b3fc4", "#e5484d"][i % 5],
        r: Math.round(Math.random() * 360),
      })),
    [],
  );
  if (reducedMotion()) return null;
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p) => (
        <i key={p.id} style={{ ["--x" as string]: `${p.x}%`, ["--d" as string]: `${p.d}s`, ["--dl" as string]: `${p.dl}s`, ["--c" as string]: p.c, ["--r" as string]: `${p.r}deg` }} />
      ))}
    </div>
  );
}

/** Dars o'qilgan sari to'lib boradigan yuqori chiziq. */
export function ReadProgress() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, h.scrollTop / max)) : 0;
      el.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="readbar" aria-hidden="true">
      <i ref={ref as React.RefObject<HTMLElement>} />
    </div>
  );
}

/** Dars mundarijasi: ko'rinib turgan bo'lim belgilanadi. */
export function LessonToc({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) visible.set(en.target.id, en.boundingClientRect.top);
          else visible.delete(en.target.id);
        });
        if (visible.size) {
          const top = [...visible.entries()].sort((a, b) => a[1] - b[1])[0][0];
          setActive(top);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  useEffect(() => {
    const n = nav.current;
    if (!n || n.scrollWidth <= n.clientWidth) return;
    const a = n.querySelector<HTMLElement>('[aria-current="true"]');
    if (a) n.scrollTo({ left: a.offsetLeft - n.clientWidth / 2 + a.clientWidth / 2, behavior: reducedMotion() ? "auto" : "smooth" });
  }, [active]);

  return (
    <nav className="toc" aria-label="Dars bo'limlari" ref={nav}>
      {items.map((i) => (
        <a key={i.id} href={`#${i.id}`} aria-current={active === i.id ? "true" : undefined}>
          {i.label}
        </a>
      ))}
    </nav>
  );
}
