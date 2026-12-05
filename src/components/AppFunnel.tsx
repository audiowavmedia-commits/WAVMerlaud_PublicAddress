/**
 * AppFunnel — five application streams converging into one line.
 * Runs once on mount. Placed in the Platform section under the headline.
 */

import { useMemo } from 'react';
import { motion } from 'motion/react';

interface App {
  id: string;
  label: string;
  icon: string; // SVG path data
  color: 'primary' | 'accent';
}

const APPS: App[] = [
  {
    id: 'music',
    label: 'Music',
    color: 'primary',
    icon: 'M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm12-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  },
  {
    id: 'paging',
    label: 'Paging',
    color: 'primary',
    icon: 'M19 11a7 7 0 0 1-7 7m0 0a7 7 0 0 1-7-7m7 7v4m0 0H8m4 0h4M12 3a7 7 0 0 1 7 7',
  },
  {
    id: 'emergency',
    label: 'Emergency',
    color: 'accent',
    icon: 'M12 9v4m0 4h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z',
  },
  {
    id: 'scheduling',
    label: 'Scheduling',
    color: 'primary',
    icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z',
  },
  {
    id: 'automation',
    label: 'Automation',
    color: 'primary',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
  },
];

// SVG viewbox: 320 × 80
// Five icons spread across x=20..300, y=10..70, converging to x=310, y=40
const ICON_POSITIONS = [
  { x: 20, y: 10 },
  { x: 20, y: 28 },
  { x: 20, y: 46 },
  { x: 20, y: 64 },
  { x: 20, y: 82 },
];
const MERGE_X = 280;
const MERGE_Y = 46;

export default function AppFunnel() {
  const lines = useMemo(() =>
    ICON_POSITIONS.map((pos, i) => ({
      // eslint-disable-next-line security/detect-object-injection
      id: APPS[i].id,
      d: `M${pos.x + 14},${pos.y + 6} C${pos.x + 60},${pos.y + 6} ${MERGE_X - 40},${MERGE_Y} ${MERGE_X},${MERGE_Y}`,
    })),
  []);

  return (
    <div
      className="relative rounded-xl overflow-hidden px-4 py-4 contain-layout"
      style={{
        background: 'hsl(var(--white) / 0.02)',
        border: '1px solid hsl(var(--white) / 0.07)',
      }}
      aria-hidden="true"
    >
      {/* Top-edge highlight */}
      <div className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent 10%, hsl(var(--primary) / 0.20) 50%, transparent 90%)' }} />

      <svg
        viewBox="0 0 320 92"
        className="w-full"
        style={{ display: 'block', overflow: 'visible' }}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* ── Converging lines ── */}
        {lines.map(({ id, d }, i) => {
          // eslint-disable-next-line security/detect-object-injection
          const app = APPS[i];
          // eslint-disable-next-line security/detect-object-injection
          const col = app.color === 'accent'
            ? 'hsl(var(--accent) / 0.55)'
            : 'hsl(var(--primary) / 0.45)';
          return (
            <motion.path
              key={`line-${id}`}
              d={d}
              fill="none"
              stroke={col}
              strokeWidth={1.2}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.3 + i * 0.12, ease: 'easeOut' as const }}
            />
          );
        })}

        {/* ── Merged output line ── */}
        <motion.line
          x1={MERGE_X} y1={MERGE_Y} x2={310} y2={MERGE_Y}
          stroke="hsl(var(--primary))"
          strokeWidth={2}
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.4, delay: 1.0, ease: 'easeOut' as const }}
        />
        {/* Arrow head */}
        <motion.path
          d={`M${306},${MERGE_Y - 4} L${312},${MERGE_Y} L${306},${MERGE_Y + 4}`}
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 1.35 }}
        />

        {/* ── Merge node ── */}
        <motion.circle
          cx={MERGE_X} cy={MERGE_Y} r={4}
          fill="hsl(var(--primary) / 0.20)"
          stroke="hsl(var(--primary))"
          strokeWidth={1}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.95, ease: 'backOut' as const }}
        />

        {/* ── App icons + labels ── */}
        {APPS.map((app, i) => {
          // eslint-disable-next-line security/detect-object-injection
          const pos = ICON_POSITIONS[i];
          const col = app.color === 'accent'
            ? 'hsl(var(--accent))'
            : 'hsl(var(--primary))';
          const bgCol = app.color === 'accent'
            ? 'hsl(var(--accent) / 0.12)'
            : 'hsl(var(--primary) / 0.12)';
          return (
            <motion.g
              key={app.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: 'easeOut' as const }}
            >
              {/* Icon background circle */}
              <circle cx={pos.x + 6} cy={pos.y + 6} r={8} fill={bgCol} />
              {/* Icon — scaled to fit 12×12 box centred on pos */}
              <svg
                x={pos.x} y={pos.y}
                width={12} height={12}
                viewBox="0 0 24 24"
                fill="none"
                stroke={col}
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={app.icon} />
              </svg>
              {/* Label */}
              <text
                x={pos.x + 18} y={pos.y + 9}
                fontSize="7"
                fontFamily="var(--font-sans)"
                fontWeight="600"
                fill="hsl(var(--grey-bright))"
                dominantBaseline="middle"
              >
                {app.label}
              </text>
            </motion.g>
          );
        })}

        {/* ── "One system" label at the end ── */}
        <motion.text
          x={316} y={MERGE_Y - 8}
          fontSize="6.5"
          fontFamily="var(--font-sans)"
          fontWeight="700"
          fill="hsl(var(--primary))"
          textAnchor="middle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 1.4 }}
        >
          One OS
        </motion.text>
      </svg>
    </div>
  );
}
