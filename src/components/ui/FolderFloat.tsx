"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Matter from "matter-js";
import "./FolderFloat.css";

const { Bodies, Body, Composite, Engine } = Matter;

export interface FolderFloatItem {
  label: string;
  value: string;
  icon?: React.ReactNode;
}

export interface FolderFloatProps {
  items: (string | FolderFloatItem)[];
  label?: string;
  sublabel?: string;
  trigger?: "hover" | "click";
  defaultOpen?: boolean;
  closeOnSelect?: boolean;
  physics?: boolean;
  drift?: number;
  onSelect?: (value: string, index: number) => void;
  onOpenChange?: (open: boolean) => void;
  folderColor?: string;
  frontColor?: string;
  paperColor?: string;
  itemColor?: string;
  itemTextColor?: string;
  labelColor?: string;
  width?: number;
  height?: number;
  radius?: number;
  spread?: number;
  lift?: number;
  tilt?: number;
  flapAngle?: number;
  restAngle?: number;
  openDuration?: number;
  stagger?: number;
  bounce?: number;
  className?: string;
}

interface PillSize {
  w: number;
  h: number;
}

interface PillPosition {
  x: number;
  y: number;
  r: number;
}

interface Zone {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

interface DragState {
  i: number;
  id: number;
  dx: number;
  dy: number;
  sx: number;
  sy: number;
  moved: boolean;
}

interface PhysicsWorld {
  engine: Matter.Engine | null;
  bodies: Matter.Body[];
  sizes: PillSize[];
  raf: number;
  last: number;
  t0: number;
  drag: DragState | null;
  zone: Zone | null;
  live: boolean;
}

const PAD = 38;
const CHAR = 7;
const GAP = 12;
const ROW = 50;
const DRAG_MIN = 4;
const ZONE_PAD = 8;

const jitter = (i: number) => {
  const x = Math.sin(i * 12.9898 + 4.1414) * 43758.5453;
  return x - Math.floor(x);
};

const layout = (
  list: FolderFloatItem[],
  spread: number,
  lift: number,
  tilt: number,
  sizes: PillSize[]
): PillPosition[] => {
  const rows: { items: { i: number; pw: number }[]; width: number }[] = [];
  let row: { i: number; pw: number }[] = [];
  let width = 0;

  list.forEach((item, i) => {
    const pw = sizes[i]?.w ?? PAD + item.label.length * CHAR + (item.icon ? 18 : 0);
    if (row.length && width + GAP + pw > spread * 2) {
      rows.push({ items: row, width });
      row = [];
      width = 0;
    }
    row.push({ i, pw });
    width += (row.length > 1 ? GAP : 0) + pw;
  });

  if (row.length) rows.push({ items: row, width });

  const pos: PillPosition[] = [];
  rows.forEach((r, ri) => {
    let x = -r.width / 2;
    const shift = (ri % 2 ? 1 : -1) * Math.min(14, spread * 0.08);
    r.items.forEach(({ i, pw }) => {
      const j = jitter(i);
      pos[i] = {
        x: x + pw / 2 + shift + (j - 0.5) * 6,
        y: -lift - ri * ROW - j * 6,
        r: tilt * (j * 2 - 1),
      };
      x += pw + GAP;
    });
  });

  return pos;
};

export default function FolderFloat({
  items,
  label = "Tools",
  sublabel = "",
  trigger = "hover",
  defaultOpen = false,
  closeOnSelect = false,
  physics = true,
  drift = 0.5,
  onSelect,
  onOpenChange,
  folderColor = "#303034",
  frontColor = "#414145",
  paperColor = "#f5f5f5",
  itemColor = "#ffffff",
  itemTextColor = "#18181b",
  labelColor = "#fafafa",
  width = 216,
  height = 152,
  radius = 15,
  spread = 156,
  lift = 36,
  tilt = 7,
  flapAngle = 34,
  restAngle = 15,
  openDuration = 500,
  stagger = 45,
  bounce = 0.3,
  className = "",
}: FolderFloatProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [reduce, setReduce] = useState(false);
  const [popped, setPopped] = useState(-1);
  const [live, setLive] = useState(false);
  const [sizes, setSizes] = useState<PillSize[]>([]);

  const openRef = useRef(defaultOpen);
  const dragged = useRef(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const anchorRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const world = useRef<PhysicsWorld>({
    engine: null,
    bodies: [],
    sizes: [],
    raf: 0,
    last: 0,
    t0: 0,
    drag: null,
    zone: null,
    live: false,
  });
  const latest = useRef<{
    onSelect?: (value: string, index: number) => void;
    onOpenChange?: (open: boolean) => void;
    drift: number;
  }>({ onSelect, onOpenChange, drift });
  const popTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const liveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    latest.current = { onSelect, onOpenChange, drift };
  });

  const list = useMemo<FolderFloatItem[]>(
    () => items.map((item) => (typeof item === "string" ? { label: item, value: item } : item)),
    [items]
  );
  const n = list.length;
  const sub = sublabel || `${n} ${n === 1 ? "tool" : "tools"}`;
  const pos = useMemo(
    () => layout(list, spread, lift, tilt, sizes),
    [list, spread, lift, tilt, sizes]
  );
  const posKey = pos.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join("|");
  const labelsKey = list.map((item) => item.label).join("|");

  useLayoutEffect(() => {
    const measure = () => {
      const next = pillRefs.current
        .slice(0, n)
        .map((el) => (el ? { w: el.offsetWidth, h: el.offsetHeight } : null));
      if (next.some((s): s is null => s === null)) return;
      const valid = next as PillSize[];
      setSizes((prev) =>
        prev.length === valid.length &&
        prev.every((s, i) => s.w === valid[i].w && s.h === valid[i].h)
          ? prev
          : valid
      );
    };
    measure();
    document.fonts?.ready.then(measure);
  }, [n, labelsKey]);

  const clearPhysics = useCallback(() => {
    const w = world.current;
    clearTimeout(liveTimer.current);
    cancelAnimationFrame(w.raf);
    w.raf = 0;
    if (w.engine) {
      w.bodies.forEach((b, i) => {
        const el = pillRefs.current[i];
        if (!el) return;
        el.style.setProperty("--x", `${b.position.x.toFixed(1)}px`);
        el.style.setProperty("--y", `${(b.position.y - w.sizes[i].h / 2).toFixed(1)}px`);
      });
      Composite.clear(w.engine.world, false, true);
      Engine.clear(w.engine);
      w.engine = null;
    }
    w.bodies = [];
    w.drag = null;
    w.live = false;
  }, []);

  const stopPhysics = useCallback(() => {
    clearPhysics();
    setLive(false);
  }, [clearPhysics]);

  const startPhysics = useCallback(() => {
    const w = world.current;
    if (w.engine) return;
    const els = pillRefs.current.slice(0, n);
    if (els.some((el): el is null => el === null)) return;

    const validEls = els as HTMLButtonElement[];
    const engine = Engine.create({ gravity: { x: 0, y: 0 } });
    engine.enableSleeping = false;
    w.engine = engine;
    w.sizes = validEls.map((el) => ({ w: el.offsetWidth, h: el.offsetHeight }));
    const ys = pos.map((p) => p.y);
    const zone: Zone = {
      left: -spread - ZONE_PAD,
      right: spread + ZONE_PAD,
      top: Math.min(...ys) - ZONE_PAD,
      bottom: -lift + Math.max(...w.sizes.map((s) => s.h)),
    };
    w.zone = zone;
    w.bodies = validEls.map((_, i) => {
      const { w: bw, h: bh } = w.sizes[i];
      const b = Bodies.rectangle(pos[i].x, pos[i].y + bh / 2, bw, bh, {
        chamfer: { radius: Math.min(bh / 2 - 1, 16) },
        restitution: 0.55,
        friction: 0,
        frictionAir: 0.08,
        inertia: Infinity,
      });
      b.plugin = { phase: jitter(i) * Math.PI * 2 };
      return b;
    });

    const T = 80;
    const walls = [
      Bodies.rectangle(
        (zone.left + zone.right) / 2,
        zone.top - T / 2,
        zone.right - zone.left + 2 * T,
        T,
        { isStatic: true }
      ),
      Bodies.rectangle(
        (zone.left + zone.right) / 2,
        zone.bottom + T / 2,
        zone.right - zone.left + 2 * T,
        T,
        { isStatic: true }
      ),
      Bodies.rectangle(
        zone.left - T / 2,
        (zone.top + zone.bottom) / 2,
        T,
        zone.bottom - zone.top + 2 * T,
        { isStatic: true }
      ),
      Bodies.rectangle(
        zone.right + T / 2,
        (zone.top + zone.bottom) / 2,
        T,
        zone.bottom - zone.top + 2 * T,
        { isStatic: true }
      ),
    ];
    Composite.add(engine.world, [...w.bodies, ...walls]);
    w.live = true;
    w.last = 0;
    w.t0 = 0;
    setLive(true);

    const tick = (now: number) => {
      const s = world.current;
      if (!s.engine) return;
      if (!s.t0) s.t0 = now;
      const dt = s.last ? Math.min(32, now - s.last) : 16;
      s.last = now;
      const t = (now - s.t0) / 1000;
      const k = latest.current.drift * 0.00005 * Math.min(1, t / 2);

      s.bodies.forEach((b, i) => {
        if (s.drag && s.drag.i === i) return;
        const ph = (b.plugin as { phase: number }).phase;
        Body.applyForce(b, b.position, {
          x: Math.sin(t * 0.9 + ph) * k * b.mass,
          y: Math.cos(t * 1.3 + ph * 1.7) * k * b.mass,
        });
      });

      Engine.update(s.engine, dt);
      s.bodies.forEach((b, i) => {
        const el = pillRefs.current[i];
        if (!el) return;
        el.style.setProperty("--x", `${b.position.x.toFixed(1)}px`);
        el.style.setProperty("--y", `${(b.position.y - s.sizes[i].h / 2).toFixed(1)}px`);
      });

      s.raf = requestAnimationFrame(tick);
    };

    w.raf = requestAnimationFrame(tick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n, spread, lift, posKey]);

  const set = useCallback(
    (next: boolean) => {
      if (openRef.current === next) return;
      openRef.current = next;
      if (!next) stopPhysics();
      setOpen(next);
      latest.current.onOpenChange?.(next);
    },
    [stopPhysics]
  );

  useEffect(() => {
    clearTimeout(liveTimer.current);
    if (!open || !physics || reduce || !n) {
      clearPhysics();
      return;
    }
    liveTimer.current = setTimeout(startPhysics, openDuration + (n - 1) * stagger + 80);
    return () => clearTimeout(liveTimer.current);
  }, [open, physics, reduce, openDuration, stagger, n, startPhysics, clearPhysics]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(mq.matches);
    const raf = window.requestAnimationFrame(sync);
    mq.addEventListener("change", sync);
    return () => {
      window.cancelAnimationFrame(raf);
      mq.removeEventListener("change", sync);
    };
  }, []);

  useEffect(
    () => () => {
      clearTimeout(popTimer.current);
      clearPhysics();
    },
    [clearPhysics]
  );

  const pick = (item: FolderFloatItem, i: number) => {
    latest.current.onSelect?.(item.value, i);
    clearTimeout(popTimer.current);
    setPopped(i);
    popTimer.current = setTimeout(() => setPopped(-1), 320);
    if (closeOnSelect) {
      buttonRef.current?.focus({ preventScroll: true });
      set(false);
    }
  };

  const pointerAt = (e: React.PointerEvent) => {
    const r = anchorRef.current?.getBoundingClientRect();
    return r ? { x: e.clientX - r.left, y: e.clientY - r.top } : { x: 0, y: 0 };
  };

  const down = (e: React.PointerEvent<HTMLButtonElement>, i: number) => {
    const w = world.current;
    if (!e.isPrimary || e.button !== 0) return;
    dragged.current = false;
    if (!w.live) return;
    const b = w.bodies[i];
    if (!b) return;
    const p = pointerAt(e);
    w.drag = {
      i,
      id: e.pointerId,
      dx: b.position.x - p.x,
      dy: b.position.y - p.y,
      sx: e.clientX,
      sy: e.clientY,
      moved: false,
    };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
  };

  const move = (e: React.PointerEvent<HTMLButtonElement>, i: number) => {
    const w = world.current;
    const d = w.drag;
    if (!d || d.i !== i || d.id !== e.pointerId) return;
    if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) >= DRAG_MIN) {
      d.moved = true;
      dragged.current = true;
      e.currentTarget.setAttribute("data-drag", "");
    }
    if (!d.moved || !w.zone) return;
    const b = w.bodies[i];
    const { w: bw, h: bh } = w.sizes[i];
    const z = w.zone;
    const p = pointerAt(e);
    const x = Math.min(z.right - bw / 2, Math.max(z.left + bw / 2, p.x + d.dx));
    const y = Math.min(z.bottom - bh / 2, Math.max(z.top + bh / 2, p.y + d.dy));
    Body.setVelocity(b, { x: (x - b.position.x) * 0.6, y: (y - b.position.y) * 0.6 });
    Body.setPosition(b, { x, y });
  };

  const up = (e: React.PointerEvent<HTMLButtonElement>, i: number) => {
    const w = world.current;
    const d = w.drag;
    if (!d || d.i !== i || d.id !== e.pointerId) return;
    w.drag = null;
    e.currentTarget.removeAttribute("data-drag");
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}
  };

  const hover = trigger === "hover";

  return (
    <div
      className={`folder-float${className ? ` ${className}` : ""}`}
      data-open={open ? "" : undefined}
      data-live={live ? "" : undefined}
      data-physics={physics ? "" : undefined}
      data-trigger={trigger}
      onPointerEnter={
        hover
          ? (e) => {
              if (e.pointerType === "mouse") set(true);
            }
          : undefined
      }
      onPointerLeave={
        hover
          ? (e) => {
              if (
                e.pointerType === "mouse" &&
                !world.current.drag &&
                !e.currentTarget.querySelector(":focus-visible")
              ) {
                set(false);
              }
            }
          : undefined
      }
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget) && !e.currentTarget.matches(":hover")) {
          set(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          buttonRef.current?.focus({ preventScroll: true });
          set(false);
        }
        if (n && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
          e.preventDefault();
          const i = pillRefs.current.findIndex((el) => el === e.target);
          const next = e.key === "ArrowDown" ? i + 1 : i < 0 ? n - 1 : i - 1;
          set(true);
          pillRefs.current[(next + n) % n]?.focus({ preventScroll: true });
        }
      }}
      style={
        {
          "--ff-w": `${width}px`,
          "--ff-h": `${height}px`,
          "--ff-r": `${radius}px`,
          "--ff-back": folderColor,
          "--ff-front": frontColor,
          "--ff-paper": paperColor,
          "--ff-item": itemColor,
          "--ff-item-ink": itemTextColor,
          "--ff-label": labelColor,
          "--ff-spread": `${spread}px`,
          "--ff-lift": `${lift}px`,
          "--ff-angle": `${flapAngle}deg`,
          "--ff-rest": `${restAngle}deg`,
          "--ff-open": `${openDuration}ms`,
          "--ff-close": `${Math.round(openDuration * 0.6)}ms`,
          "--ff-stagger": `${stagger}ms`,
          "--ff-n": n,
          "--ff-spring": `cubic-bezier(0.34, ${(1 + bounce * 1.9).toFixed(2)}, 0.64, 1)`,
        } as React.CSSProperties
      }
    >
      <div className="folder-float__folder">
        <span className="folder-float__back" aria-hidden="true" />
        <span className="folder-float__paper" aria-hidden="true" />
        <span className="folder-float__front" aria-hidden="true">
          <span className="folder-float__label">{label}</span>
          <span className="folder-float__sub">{sub}</span>
        </span>
        <button
          type="button"
          className="folder-float__trigger"
          ref={buttonRef}
          aria-expanded={open}
          aria-label={`${label}, ${sub}`}
          onClick={() => set(!open)}
        />
      </div>

      <div ref={anchorRef} className="folder-float__items">
        {list.map((item, i) => {
          const p = pos[i] ?? { x: 0, y: -lift, r: 0 };
          return (
            <button
              key={`${item.value}-${i}`}
              ref={(el) => {
                pillRefs.current[i] = el;
              }}
              type="button"
              className="folder-float__item"
              tabIndex={open ? 0 : -1}
              aria-hidden={!open}
              data-pop={popped === i ? "" : undefined}
              style={
                {
                  "--i": i,
                  "--x": `${p.x.toFixed(1)}px`,
                  "--y": `${p.y.toFixed(1)}px`,
                  "--r": `${p.r.toFixed(2)}deg`,
                } as React.CSSProperties
              }
              onPointerDown={(e) => down(e, i)}
              onPointerMove={(e) => move(e, i)}
              onPointerUp={(e) => up(e, i)}
              onPointerCancel={(e) => up(e, i)}
              onLostPointerCapture={(e) => up(e, i)}
              onClick={(e) => {
                if (!dragged.current || e.detail === 0) pick(item, i);
              }}
            >
              <span className="folder-float__drift">
                {item.icon}
                <span>{item.label}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
