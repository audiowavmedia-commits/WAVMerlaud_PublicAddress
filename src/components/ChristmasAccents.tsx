/**
 * ChristmasAccents — Filipino Christmas whisper theme.
 *
 * Inspired by the WAVHub "Maligayang Pasko" reference: a multicolour parol
 * (the iconic Filipino star lantern) with warm gold greeting text.
 *
 * Traditional Filipino parol colours: red, orange, yellow, teal, green —
 * each point of the star a different hue, the bamboo frame radiating outward.
 * All colours come from CSS variables defined in globals.css (--parol-*).
 *
 * Exports:
 *  - FairyLightStrip  — multicolour dots along the top of every page
 *  - MaligayangPasko  — whisper greeting for the header right side
 *  - FooterParols     — micro parol stars beside the footer copyright
 *
 * Constraints:
 *  - pointer-events: none throughout.
 *  - prefers-reduced-motion: all animations off.
 *  - aria-hidden on every element.
 *  - Opacity kept low — this is a whisper, not a decoration.
 */

import { useMemo } from 'react';

// ─── Parol colour tokens (must match globals.css --parol-* variables) ─────────
const COLOURS = [
  'hsl(var(--parol-red))',
  'hsl(var(--parol-orange))',
  'hsl(var(--parol-yellow))',
  'hsl(var(--parol-teal))',
  'hsl(var(--parol-green))',
];
const GLOWS = [
  'hsl(var(--parol-red) / 0.5)',
  'hsl(var(--parol-orange) / 0.5)',
  'hsl(var(--parol-yellow) / 0.5)',
  'hsl(var(--parol-teal) / 0.5)',
  'hsl(var(--parol-green) / 0.5)',
];

// ─── Multicolour Parol SVG ────────────────────────────────────────────────────
// Each of the 5 star points is filled with its own traditional colour.
// Outer radius 10, inner radius 4, centred at (12,12) in a 24×24 viewbox.
function ParolStar({ size = 14, opacity = 0.7 }: { size?: number; opacity?: number }) {
  const outer = (i: number) => {
    const a = ((i * 72 - 90) * Math.PI) / 180;
    return { x: 12 + 10 * Math.cos(a), y: 12 + 10 * Math.sin(a) };
  };
  const inner = (i: number) => {
    const a = ((i * 72 - 90 + 36) * Math.PI) / 180;
    return { x: 12 + 4 * Math.cos(a), y: 12 + 4 * Math.sin(a) };
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0, opacity }}
    >
      {[0, 1, 2, 3, 4].map((i) => {
        const o = outer(i);
        const il = inner(i);
        const ir = inner((i + 1) % 5);
        return (
          <polygon
            key={i}
            points={`${o.x},${o.y} ${il.x},${il.y} 12,12 ${ir.x},${ir.y}`}
            fill={COLOURS[i]}
            style={{ filter: `drop-shadow(0 0 2px ${GLOWS[i]})` }}
          />
        );
      })}
      {/* Bamboo frame — radiating lines in parol-gold */}
      {[0, 1, 2, 3, 4].map((i) => {
        const o = outer(i);
        return (
          <line
            key={i}
            x1="12" y1="12"
            x2={o.x} y2={o.y}
            stroke="hsl(var(--parol-gold))"
            strokeWidth="0.4"
            strokeOpacity="0.35"
          />
        );
      })}
    </svg>
  );
}

// ─── Fairy-light strip ────────────────────────────────────────────────────────
// 16 multicolour dots, 5px, ~35% base opacity — a whisper of festivity.
export function FairyLightStrip() {
  const lights = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        colour: COLOURS[i % COLOURS.length],
        glow: GLOWS[i % GLOWS.length],
        delay: (i * 0.32).toFixed(2),
        duration: (2.4 + (i % 5) * 0.35).toFixed(2),
      })),
    []
  );

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '22px',
        zIndex: 49,
        pointerEvents: 'none',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-around',
        paddingBottom: '4px',
        borderBottom: '1px solid hsl(var(--parol-gold) / 0.10)',
      }}
    >
      {lights.map((light) => (
        <div
          key={light.id}
          style={{
            width: '5px',
            height: '5px',
            borderRadius: '50%',
            background: light.colour,
            boxShadow: `0 0 4px 1px ${light.glow}`,
            opacity: 0.35,
            animationName: 'parol-twinkle',
            animationDuration: `${light.duration}s`,
            animationDelay: `${light.delay}s`,
            animationTimingFunction: 'ease-in-out',
            animationIterationCount: 'infinite',
            animationDirection: 'alternate',
          }}
        />
      ))}
    </div>
  );
}

// ─── "Maligayang Pasko" header whisper ───────────────────────────────────────
// Tiny gold greeting + micro parol, sits quietly in the header right side.
export function MaligayangPasko() {
  return (
    <div
      aria-hidden="true"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '5px',
        pointerEvents: 'none',
        opacity: 0.45,
        userSelect: 'none',
      }}
    >
      <div
        style={{
          animationName: 'parol-sway',
          animationDuration: '5s',
          animationTimingFunction: 'ease-in-out',
          animationIterationCount: 'infinite',
          animationDirection: 'alternate',
          transformOrigin: 'top center',
          lineHeight: 0,
        }}
      >
        <ParolStar size={12} opacity={1} />
      </div>
      <span
        style={{
          fontSize: '10px',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 500,
          letterSpacing: '0.06em',
          color: 'hsl(var(--parol-gold))',
          whiteSpace: 'nowrap',
        }}
      >
        Maligayang Pasko
      </span>
    </div>
  );
}

// ─── Snowflake drift ────────────────────────────────────────────────────────────
// 22 tiny white dots fall slowly across the full viewport.
// Size 2–3px, opacity 0.25–0.45, long durations (14–28s) — barely there.
// Each flake has a unique horizontal drift via translateX in the keyframe.
export function SnowflakeDrift() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: `${2 + ((i * 4.3) % 96)}%`,
        size: 2 + (i % 2),
        duration: `${14 + (i % 8) * 1.8}s`,
        delay: `-${(i * 1.3) % 18}s`, // negative delay = already mid-fall on load
        opacity: 0.25 + (i % 3) * 0.07,
      })),
    []
  );

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {flakes.map((f) => (
        <div
          key={f.id}
          style={{
            position: 'absolute',
            top: '-6px',
            left: f.left,
            width: `${f.size}px`,
            height: `${f.size}px`,
            borderRadius: '50%',
            background: 'hsl(var(--foreground) / 0.9)',
            opacity: f.opacity,
            animationName: 'parol-snow',
            animationDuration: f.duration,
            animationDelay: f.delay,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
          }}
        />
      ))}
    </div>
  );
}

// ─── Footer parol lanterns ────────────────────────────────────────────────────
export function FooterParols() {
  return (
    <div
      aria-hidden="true"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        pointerEvents: 'none',
        opacity: 0.5,
      }}
    >
      <div
        style={{
          animationName: 'parol-sway',
          animationDuration: '5s',
          animationTimingFunction: 'ease-in-out',
          animationIterationCount: 'infinite',
          animationDirection: 'alternate',
          transformOrigin: 'top center',
        }}
      >
        <ParolStar size={13} opacity={1} />
      </div>
      <div
        style={{
          animationName: 'parol-sway',
          animationDuration: '4s',
          animationDelay: '1.2s',
          animationTimingFunction: 'ease-in-out',
          animationIterationCount: 'infinite',
          animationDirection: 'alternate',
          transformOrigin: 'top center',
        }}
      >
        <ParolStar size={10} opacity={1} />
      </div>
    </div>
  );
}
