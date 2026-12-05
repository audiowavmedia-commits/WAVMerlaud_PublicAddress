/**
 * ZoneMap — animated SVG floor plan for the WAVMerlaud homepage hero.
 *
 * Behaviour:
 *  1. On mount: a signal radiates from the central OS node out to each zone
 *     (zone-by-zone, ~250 ms apart). Each zone dot lights up lime as the
 *     signal arrives.
 *  2. Every 5.5 s: a thin scan line sweeps left-to-right across the map.
 *     Each zone it crosses ticks to a confirmed-green state briefly, then
 *     returns to its lit state — showing "continuous supervision."
 *  3. The status card below the map cycles through zone entries, one of
 *     which is amber (impedance drift) to show "warns before a zone fails."
 */

import { useEffect, useRef, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// ─── Floor plan geometry ──────────────────────────────────────────────────────
// Viewbox: 0 0 280 200. All coords in viewbox units.
// OS node sits at centre. Zones are rooms around it.

const OS_NODE = { x: 140, y: 100 };

interface Zone {
  id: string;
  label: string;
  // Room rect
  rx: number; ry: number; rw: number; rh: number;
  // Speaker dot position
  sx: number; sy: number;
  // Signal path from OS node to speaker (intermediate waypoint optional)
  wx?: number; wy?: number;
}

const ZONES: Zone[] = [
  { id: 'z1', label: 'Anchor Store',  rx: 10,  ry: 10,  rw: 70, rh: 50, sx: 45,  sy: 35,  wx: 80,  wy: 35  },
  { id: 'z2', label: 'Food Court',    rx: 200, ry: 10,  rw: 70, rh: 50, sx: 235, sy: 35,  wx: 200, wy: 35  },
  { id: 'z3', label: 'Fashion Wing',  rx: 10,  ry: 75,  rw: 70, rh: 50, sx: 45,  sy: 100, wx: 80,  wy: 100 },
  { id: 'z4', label: 'Service Bay',   rx: 200, ry: 75,  rw: 70, rh: 50, sx: 235, sy: 100, wx: 200, wy: 100 },
  { id: 'z5', label: 'Car Park',      rx: 10,  ry: 140, rw: 70, rh: 50, sx: 45,  sy: 165, wx: 80,  wy: 165 },
  { id: 'z6', label: 'Cinema Level',  rx: 200, ry: 140, rw: 70, rh: 50, sx: 235, sy: 165, wx: 200, wy: 165 },
  { id: 'z7', label: 'Main Atrium',   rx: 95,  ry: 10,  rw: 90, rh: 35, sx: 140, sy: 27,  wx: 140, wy: 60  },
  { id: 'z8', label: 'Basement Mall', rx: 95,  ry: 155, rw: 90, rh: 35, sx: 140, sy: 172, wx: 140, wy: 140 },
];

// ─── Status card data ─────────────────────────────────────────────────────────
interface StatusEntry {
  zone: string;
  location: string;
  speakers: number;
  status: 'ok' | 'warn';
  detail: string;
}

const STATUS_ENTRIES: StatusEntry[] = [
  { zone: 'Zone 01', location: 'Main Atrium',   speakers: 48, status: 'ok',   detail: 'Background music active' },
  { zone: 'Zone 03', location: 'Fashion Wing',  speakers: 64, status: 'ok',   detail: 'Tenant playlist running' },
  { zone: 'Zone 07', location: 'Food Court',    speakers: 36, status: 'ok',   detail: 'Dining ambience active' },
  { zone: 'Zone 12', location: 'Car Park L3',   speakers: 24, status: 'warn', detail: 'Line impedance drift · Technician alerted' },
  { zone: 'Zone 04', location: 'Anchor Store',  speakers: 52, status: 'ok',   detail: 'Promotional paging' },
  { zone: 'Zone 08', location: 'Basement Mall', speakers: 18, status: 'ok',   detail: 'Scheduled announcement' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function buildPath(zone: Zone): string {
  if (zone.wx !== undefined && zone.wy !== undefined) {
    return `M${OS_NODE.x},${OS_NODE.y} L${zone.wx},${zone.wy} L${zone.sx},${zone.sy}`;
  }
  return `M${OS_NODE.x},${OS_NODE.y} L${zone.sx},${zone.sy}`;
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function ZoneMap() {
  // Which zones have received the initial signal
  const [litZones, setLitZones] = useState<Set<string>>(new Set());
  // Which zones are currently being swept (briefly brighter)
  const [sweptZones, setSweptZones] = useState<Set<string>>(new Set());
  // Scan line X position (0–280), null = not sweeping
  const [scanX, setScanX] = useState<number | null>(null);
  // Status card index
  const [statusIdx, setStatusIdx] = useState(0);
  const [statusVisible, setStatusVisible] = useState(true);

  const sweepRafRef = useRef<number | null>(null);
  const sweepIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const statusIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // ── 1. Initial signal propagation ──────────────────────────────────────────
  useEffect(() => {
    const timeouts: ReturnType<typeof setTimeout>[] = [];
    ZONES.forEach((zone, i) => {
      const t = setTimeout(() => {
        setLitZones(prev => new Set([...prev, zone.id]));
      }, 400 + i * 260);
      timeouts.push(t);
    });
    return () => timeouts.forEach(clearTimeout);
  }, []);

  // ── 2. Supervision sweep ───────────────────────────────────────────────────
  useEffect(() => {
    function runSweep() {
      const duration = 2200; // ms for full sweep
      const start = performance.now();

      function tick(now: number) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const x = progress * 280;
        setScanX(x);

        // Light up zones as the scan line crosses their speaker dot
        setSweptZones(prev => {
          const next = new Set(prev);
          ZONES.forEach(z => {
            if (z.sx <= x) next.add(z.id);
          });
          return next;
        });

        if (progress < 1) {
          sweepRafRef.current = requestAnimationFrame(tick);
        } else {
          // Sweep done — reset
          setTimeout(() => {
            setScanX(null);
            setSweptZones(new Set());
          }, 600);
        }
      }

      sweepRafRef.current = requestAnimationFrame(tick);
    }

    // First sweep after initial propagation settles
    const firstDelay = setTimeout(runSweep, 3200);
    sweepIntervalRef.current = setInterval(runSweep, 5500);

    return () => {
      clearTimeout(firstDelay);
      if (sweepIntervalRef.current) clearInterval(sweepIntervalRef.current);
      if (sweepRafRef.current) cancelAnimationFrame(sweepRafRef.current);
    };
  }, []);

  // ── 3. Status card rotation ────────────────────────────────────────────────
  useEffect(() => {
    statusIntervalRef.current = setInterval(() => {
      setStatusVisible(false);
      setTimeout(() => {
        setStatusIdx(i => (i + 1) % STATUS_ENTRIES.length);
        setStatusVisible(true);
      }, 300);
    }, 3200);
    return () => {
      if (statusIntervalRef.current) clearInterval(statusIntervalRef.current);
    };
  }, []);

  // eslint-disable-next-line security/detect-object-injection
  const entry = STATUS_ENTRIES[statusIdx];

  // Memoised path strings — static geometry
  const paths = useMemo(() => ZONES.map(z => ({ id: z.id, d: buildPath(z) })), []);

  return (
    <div className="flex flex-col gap-3 w-full select-none contain-layout" aria-hidden="true">

      {/* ── SVG floor plan ── */}
      <div
        className="relative rounded-xl overflow-hidden"
        style={{
          background: 'hsl(var(--white) / 0.02)',
          border: '1px solid hsl(var(--white) / 0.08)',
          boxShadow: 'var(--shadow-card-float)',
        }}
      >
        {/* Top-edge highlight */}
        <div className="absolute top-0 left-0 right-0 h-px pointer-events-none z-10"
          style={{ background: 'linear-gradient(90deg, transparent 10%, hsl(var(--white) / 0.18) 50%, transparent 90%)' }} />

        <svg
          viewBox="0 0 280 200"
          className="w-full"
          style={{ display: 'block' }}
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* ── Room outlines ── */}
          {ZONES.map(z => (
            <rect
              key={z.id}
              x={z.rx} y={z.ry} width={z.rw} height={z.rh}
              rx={3}
              fill="hsl(var(--white) / 0.025)"
              stroke={litZones.has(z.id)
                ? 'hsl(var(--primary) / 0.35)'
                : 'hsl(var(--white) / 0.08)'}
              strokeWidth={litZones.has(z.id) ? 0.8 : 0.5}
              style={{ transition: 'stroke 0.4s ease, stroke-width 0.4s ease' }}
            />
          ))}

          {/* ── Zone labels ── */}
          {ZONES.map(z => (
            <text
              key={`lbl-${z.id}`}
              x={z.rx + z.rw / 2}
              y={z.ry + z.rh / 2 + 1}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="5.5"
              fontFamily="var(--font-sans)"
              fill={litZones.has(z.id)
                ? 'hsl(var(--primary) / 0.75)'
                : 'hsl(var(--white) / 0.25)'}
              style={{ transition: 'fill 0.4s ease' }}
            >
              {z.label}
            </text>
          ))}

          {/* ── Signal paths — drawn once zones are lit ── */}
          {paths.map(({ id, d }) => (
            <motion.path
              key={`path-${id}`}
              d={d}
              fill="none"
              stroke="hsl(var(--primary) / 0.30)"
              strokeWidth={0.6}
              strokeDasharray="2 3"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={litZones.has(id)
                ? { pathLength: 1, opacity: 1 }
                : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' as const }}
            />
          ))}

          {/* ── OS node — central hub ── */}
          <motion.circle
            cx={OS_NODE.x} cy={OS_NODE.y} r={7}
            fill="hsl(var(--primary) / 0.15)"
            stroke="hsl(var(--primary))"
            strokeWidth={1}
            animate={{ r: [7, 8.5, 7] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' as const }}
          />
          {/* Outer pulse ring */}
          <motion.circle
            cx={OS_NODE.x} cy={OS_NODE.y} r={12}
            fill="none"
            stroke="hsl(var(--primary) / 0.20)"
            strokeWidth={0.8}
            animate={{ r: [12, 18, 12], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' as const }}
          />
          <text
            x={OS_NODE.x} y={OS_NODE.y + 1}
            textAnchor="middle" dominantBaseline="middle"
            fontSize="4" fontFamily="var(--font-sans)" fontWeight="700"
            fill="hsl(var(--primary))"
          >OS</text>

          {/* ── Speaker dots ── */}
          {ZONES.map(z => {
            const isLit = litZones.has(z.id);
            const isSwept = sweptZones.has(z.id);
            return (
              <g key={`dot-${z.id}`}>
                {/* Glow halo when swept */}
                {isSwept && (
                  <motion.circle
                    cx={z.sx} cy={z.sy} r={5}
                    fill="hsl(var(--primary) / 0.20)"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  />
                )}
                <circle
                  cx={z.sx} cy={z.sy} r={2.5}
                  fill={isSwept
                    ? 'hsl(var(--primary))'
                    : isLit
                      ? 'hsl(var(--primary) / 0.75)'
                      : 'hsl(var(--white) / 0.15)'}
                  stroke={isLit ? 'hsl(var(--primary) / 0.50)' : 'hsl(var(--white) / 0.10)'}
                  strokeWidth={0.6}
                  style={{ transition: 'fill 0.35s ease, stroke 0.35s ease' }}
                />
              </g>
            );
          })}

          {/* ── Scan line ── */}
          {scanX !== null && (
            <line
              x1={scanX} y1={0} x2={scanX} y2={200}
              stroke="hsl(var(--primary) / 0.55)"
              strokeWidth={0.8}
              strokeDasharray="3 2"
            />
          )}
        </svg>

        {/* Corner label */}
        <div className="absolute top-2 right-3 flex items-center gap-1.5">
          <motion.div
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: 'hsl(var(--primary))' }}
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
          <span className="text-[9px] font-mono font-semibold tracking-widest uppercase"
            style={{ color: 'hsl(var(--primary) / 0.70)' }}>
            Live supervision
          </span>
        </div>
      </div>

      {/* ── Status card rotator ── */}
      <div
        className="relative rounded-lg overflow-hidden"
        style={{
          background: 'hsl(var(--white) / 0.03)',
          border: `1px solid hsl(var(--${entry.status === 'warn' ? 'accent' : 'primary'}) / 0.25)`,
          boxShadow: entry.status === 'warn'
            ? '0 0 0 1px hsl(var(--accent) / 0.18), 0 4px 16px hsl(var(--black) / 0.50)'
            : '0 0 0 1px hsl(var(--primary) / 0.12), 0 4px 16px hsl(var(--black) / 0.50)',
          transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
          minHeight: '56px',
        }}
      >
        {/* Top-edge highlight */}
        <div className="absolute top-0 left-0 right-0 h-px pointer-events-none"
          style={{ background: `linear-gradient(90deg, transparent 10%, hsl(var(--${entry.status === 'warn' ? 'accent' : 'primary'}) / 0.30) 50%, transparent 90%)` }} />

        <AnimatePresence mode="wait">
          {statusVisible && (
            <motion.div
              key={statusIdx}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: 'easeOut' as const }}
              className="flex items-center gap-3 px-4 py-3"
            >
              {/* Status dot */}
              <motion.div
                className="w-2 h-2 rounded-full shrink-0"
                style={{ background: entry.status === 'warn' ? 'hsl(var(--accent))' : 'hsl(var(--primary))' }}
                animate={entry.status === 'warn'
                  ? { opacity: [1, 0.4, 1] }
                  : { opacity: 1 }}
                transition={{ duration: 1.2, repeat: entry.status === 'warn' ? Infinity : 0 }}
              />

              {/* Zone info */}
              <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-mono font-bold"
                    style={{ color: entry.status === 'warn' ? 'hsl(var(--accent))' : 'hsl(var(--primary))' }}>
                    {entry.zone}
                  </span>
                  <span className="text-xs" style={{ color: 'hsl(var(--white) / 0.55)' }}>·</span>
                  <span className="text-xs font-medium" style={{ color: 'hsl(var(--grey-bright))' }}>
                    {entry.location}
                  </span>
                  <span className="text-xs" style={{ color: 'hsl(var(--white) / 0.55)' }}>·</span>
                  <span className="text-xs" style={{ color: 'hsl(var(--grey-mid))' }}>
                    {entry.speakers} speakers
                  </span>
                </div>
                <span className="text-xs truncate"
                  style={{ color: entry.status === 'warn' ? 'hsl(var(--accent) / 0.90)' : 'hsl(var(--grey-mid))' }}>
                  {entry.detail}
                </span>
              </div>

              {/* Status badge */}
              <span
                className="text-[9px] font-bold px-2 py-0.5 rounded shrink-0"
                style={{
                  background: entry.status === 'warn'
                    ? 'hsl(var(--accent) / 0.15)'
                    : 'hsl(var(--primary) / 0.12)',
                  color: entry.status === 'warn'
                    ? 'hsl(var(--accent))'
                    : 'hsl(var(--primary))',
                  border: `1px solid hsl(var(--${entry.status === 'warn' ? 'accent' : 'primary'}) / 0.25)`,
                  letterSpacing: '0.06em',
                }}
              >
                {entry.status === 'warn' ? 'ALERT' : 'OK'}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
