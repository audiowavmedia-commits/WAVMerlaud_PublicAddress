import { Link } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { useRef, useState, useEffect, useMemo, useCallback } from 'react';
import { technology, technology_faq } from 'virtual:content';

const site = 'https://wavmerlaud.com';
const techUrl = `${site}/technology`;
const techJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${techUrl}#webpage`,
      url: techUrl,
      name: 'EN54-16 IP Public Address & Voice Alarm Technology — WAVMerlaud Audio OS',
      description: 'Technical architecture of the WAVMerlaud Audio OS: EN54-16 certified voice alarm, continuous per-speaker line supervision, sub-10ms latency, IP multicast transport, and integration with BACnet, Modbus, KNX, and SIP.',
      isPartOf: { '@id': `${site}/#website` },
      about: { '@id': `${site}/#organization` },
      datePublished: '2026-09-18',
      dateModified: '2026-09-29',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', 'h2', '.tech-summary'] }
    },
    {
      '@type': 'Product',
      '@id': `${techUrl}#product`,
      name: 'WAVMerlaud Audio OS',
      description: 'EN54-16 and EN54-24 certified IP public address and voice alarm management platform. Manages 10 to 10,000+ zones from a single browser-based dashboard. Sub-10ms latency, continuous per-speaker line supervision, active-active failover under 1 second.',
      brand: { '@id': `${site}/#organization` },
      manufacturer: { '@id': `${site}/#organization` },
      category: 'Public Address and Voice Alarm System',
      url: techUrl,
      additionalProperty: [
        { '@type': 'PropertyValue', name: 'EN54-16 Certification', value: 'Voice Alarm Control and Indicating Equipment' },
        { '@type': 'PropertyValue', name: 'EN54-24 Certification', value: 'Loudspeakers for Voice Alarm Systems' },
        { '@type': 'PropertyValue', name: 'Audio Latency', value: 'Sub-10ms end-to-end' },
        { '@type': 'PropertyValue', name: 'Failover Time', value: 'Under 1 second, active-active' },
        { '@type': 'PropertyValue', name: 'Zone Capacity', value: '10 to 10,000+ zones' },
        { '@type': 'PropertyValue', name: 'Audio Channels', value: '256 simultaneous independent channels' },
        { '@type': 'PropertyValue', name: 'Transport Protocol', value: 'IP multicast (IGMP) with DSCP/802.1p QoS' },
        { '@type': 'PropertyValue', name: 'Integrations', value: 'BACnet, Modbus, KNX, LonWorks, MQTT, REST API, SNMP, SIP/PABX, Crestron, AMX, Control4' },
        { '@type': 'PropertyValue', name: 'Hardware Rating', value: 'ATEX and IP65+ for hazardous environments' }
      ],
      offers: { '@type': 'Offer', url: `${site}/contact`, description: 'Contact for specification and pricing' }
    },
    {
      '@type': 'FAQPage',
      '@id': `${techUrl}#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What does EN54-16 certification mean for a PA system?',
          acceptedAnswer: { '@type': 'Answer', text: 'EN 54-16 is the European standard for Voice Alarm Control and Indicating Equipment (VACIE). A system certified to EN54-16 has been independently tested to confirm it can reliably initiate and manage emergency voice alarm broadcasts, maintain priority over all other audio sources, and provide fault monitoring and reporting. WAVMerlaud management software is certified to EN54-16.' }
        },
        {
          '@type': 'Question',
          name: 'How does WAVMerlaud supervise speaker lines?',
          acceptedAnswer: { '@type': 'Answer', text: 'WAVMerlaud performs continuous per-speaker line supervision, detecting open circuit, short circuit, and impedance faults in real time — not at the next scheduled test broadcast. Faults are reported to the zone level, allowing maintenance teams to locate and resolve issues before they affect life-safety performance.' }
        },
        {
          '@type': 'Question',
          name: 'What is the audio latency of the WAVMerlaud system?',
          acceptedAnswer: { '@type': 'Answer', text: 'WAVMerlaud delivers sub-10ms end-to-end audio latency across all zones. This is achieved through IP multicast transport with DSCP/802.1p QoS prioritisation on standard managed Ethernet switches.' }
        },
        {
          '@type': 'Question',
          name: 'Does WAVMerlaud require proprietary network infrastructure?',
          acceptedAnswer: { '@type': 'Answer', text: 'No. WAVMerlaud uses standard IP multicast (IGMP) transport and runs on any managed Ethernet switch that supports IGMP snooping and DSCP/802.1p QoS. No proprietary network hardware is required.' }
        },
        {
          '@type': 'Question',
          name: 'What building systems can WAVMerlaud integrate with?',
          acceptedAnswer: { '@type': 'Answer', text: 'WAVMerlaud integrates natively with BACnet, Modbus, KNX, LonWorks, MQTT, REST API, SNMP, SIP/PABX, Crestron, AMX, and Control4. It can receive triggers from fire alarm panels, building management systems, access control, and industrial sensor systems.' }
        }
      ]
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site}/` },
        { '@type': 'ListItem', position: 2, name: 'Technology', item: techUrl }
      ]
    }
  ]
};

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } }
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

// ─── Animated signal wave (SVG child — no content) ────────────────────────────
function SignalWave({ color, delay = 0, amplitude = 1 }: {color: string;delay?: number;amplitude?: number;}) {
  // Memoised on amplitude — the 120-point trig array is static per amplitude value.
  const pts = useMemo(() => Array.from({ length: 120 }, (_, i) => {
    const x = i / 119 * 100;
    const y = 50 + Math.sin(i / 119 * Math.PI * 10) * 28 * amplitude * Math.sin(i / 119 * Math.PI);
    return `${x},${y}`;
  }).join(' '), [amplitude]);
  return (
    <motion.polyline
      points={pts}
      fill="none"
      stroke={color}
      strokeWidth="0.6"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 2.4, delay, ease: 'easeInOut' as const }} />);


}

// ─── Hero network diagram (no content) ───────────────────────────────────────
function HeroNetworkDiagram() {
  const nodes = [
  { id: 'mgmt', x: 50, y: 18, label: 'WAVMerlaud', sub: 'Management', color: 'var(--primary)', size: 16 },
  { id: 'net', x: 50, y: 50, label: 'IP Network', sub: 'Distribution', color: 'var(--accent)', size: 13 },
  { id: 'z1', x: 16, y: 78, label: 'Zone A', sub: 'Output', color: 'var(--primary)', size: 9 },
  { id: 'z2', x: 36, y: 82, label: 'Zone B', sub: 'Output', color: 'var(--primary)', size: 9 },
  { id: 'z3', x: 64, y: 82, label: 'Zone C', sub: 'Output', color: 'var(--primary)', size: 9 },
  { id: 'z4', x: 84, y: 78, label: 'Zone D', sub: 'Output', color: 'var(--primary)', size: 9 }];

  const edges = [
  { from: 'mgmt', to: 'net' }, { from: 'net', to: 'z1' }, { from: 'net', to: 'z2' },
  { from: 'net', to: 'z3' }, { from: 'net', to: 'z4' }];

  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));
  return (
    <div
      className="relative w-full rounded-xl overflow-hidden"
      style={{ aspectRatio: '4/3', background: 'hsl(var(--card))', border: '1px solid hsl(var(--primary) / 0.2)' }}>
      
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: `linear-gradient(hsl(var(--primary) / 0.05) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary) / 0.05) 1px, transparent 1px)`,
        backgroundSize: '24px 24px'
      }} />
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 60% 60% at 50% 40%, hsl(var(--primary) / 0.08) 0%, transparent 70%)'
      }} />
      <svg viewBox="0 0 100 105" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        {edges.map((e, i) => {
          const a = nodeMap[e.from];const b = nodeMap[e.to];
          return (
            <motion.line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
            stroke="hsl(var(--primary) / 0.3)" strokeWidth="0.4" strokeDasharray="2 1.5"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 + i * 0.1 }} />);

        })}
        {edges.map((e, i) => {
          const a = nodeMap[e.from];const b = nodeMap[e.to];
          return (
            <motion.circle key={`pkt-${i}`} r="0.8" fill="hsl(var(--accent))"
            initial={{ cx: a.x, cy: a.y, opacity: 0 }}
            animate={{ cx: [a.x, b.x], cy: [a.y, b.y], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.8, delay: 1 + i * 0.4, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' as const }} />);

        })}
        {nodes.map((node, i) =>
        <g key={node.id}>
            <motion.circle cx={node.x} cy={node.y} r={node.size * 0.7} fill="none"
          stroke={`hsl(${node.color} / 0.3)`} strokeWidth="0.4"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2.5, delay: i * 0.3, repeat: Infinity }}
          style={{ transformOrigin: `${node.x}px ${node.y}px` }} />
            <motion.circle cx={node.x} cy={node.y} r={node.size * 0.45}
          fill={`hsl(${node.color} / 0.15)`} stroke={`hsl(${node.color} / 0.7)`} strokeWidth="0.5"
          initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 + i * 0.12, type: 'spring' as const, stiffness: 200 }}
          style={{ transformOrigin: `${node.x}px ${node.y}px` }} />
            <motion.text x={node.x} y={node.y + node.size * 0.45 + 2.8} textAnchor="middle"
          fontSize="3.2" fontWeight="700" fill="hsl(var(--foreground))"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 + i * 0.1 }}>
              {node.label}
            </motion.text>
            <motion.text x={node.x} y={node.y + node.size * 0.45 + 5.6} textAnchor="middle"
          fontSize="2.5" fill="hsl(var(--muted-foreground))"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 + i * 0.1 }}>
              {node.sub}
            </motion.text>
          </g>
        )}
      </svg>
      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-4 py-2"
      style={{ borderTop: '1px solid hsl(var(--primary) / 0.15)', background: 'hsl(var(--card) / 0.9)' }}>
        <div className="flex items-center gap-2">
          <motion.div className="w-1.5 h-1.5 rounded-full" style={{ background: 'hsl(var(--primary))' }}
          animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.4, repeat: Infinity }} />
          <span className="text-xs font-mono" style={{ color: 'hsl(var(--primary))', letterSpacing: '0.08em' }}>NETWORK ACTIVE</span>
        </div>
        <span className="text-xs font-mono" style={{ color: 'hsl(var(--muted-foreground))' }}>IP-NATIVE · EN54</span>
      </div>
    </div>);

}

// ─── Waveform divider (no content) ───────────────────────────────────────────
function WaveDivider({ flip = false }: {flip?: boolean;}) {
  // Memoised — point arrays are static; recomputing 160 trig calls on every
  // render is wasteful when the output never changes.
  const pts = useMemo(() => Array.from({ length: 80 }, (_, i) => {
    const x = i / 79 * 100;
    const y = 50 + Math.sin(i / 79 * Math.PI * 10) * 22 * Math.sin(i / 79 * Math.PI);
    return `${x},${y}`;
  }).join(' '), []);
  const pts2 = useMemo(() => Array.from({ length: 80 }, (_, i) => {
    const x = i / 79 * 100;
    const y = 50 + Math.sin(i / 79 * Math.PI * 10 + 1.2) * 14 * Math.sin(i / 79 * Math.PI);
    return `${x},${y}`;
  }).join(' '), []);
  return (
    <div className="w-full overflow-hidden" style={{ height: '40px', transform: flip ? 'scaleY(-1)' : 'none' }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
        <polyline points={pts} fill="none" stroke="hsl(var(--primary) / 0.18)" strokeWidth="0.7" />
        <polyline points={pts2} fill="none" stroke="hsl(var(--accent) / 0.1)" strokeWidth="0.5" />
      </svg>
    </div>);

}

// ─── Sticky subnav (no content) ──────────────────────────────────────────────
const SECTIONS = [
{ id: 'architecture', label: 'Architecture' },
{ id: 'capabilities', label: 'Capabilities' },
{ id: 'supervision', label: 'Supervision' },
{ id: 'compliance', label: 'Compliance' },
{ id: 'integration', label: 'Integration' },
{ id: 'emergency', label: 'Emergency Voice' },
{ id: 'resilience', label: 'Power Resilience' }];

function SubNav() {
  const [active, setActive] = useState('architecture');
  const [visible, setVisible] = useState(false);
  // Throttle with rAF — the raw scroll event fires on every pixel (60–120×/s).
  // Wrapping in rAF coalesces updates to one per animation frame (~16ms).
  const rafRef = useRef<number | null>(null);
  const onScroll = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      setVisible(window.scrollY > 300);
      for (const s of [...SECTIONS].reverse()) {
        const el = document.getElementById(s.id);
        if (el && window.scrollY >= el.offsetTop - 120) { setActive(s.id); break; }
      }
    });
  }, []);
  useEffect(() => {
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [onScroll]);
  return (
    <AnimatePresence>
      {visible &&
      <motion.nav aria-label="Technology page sections"
      initial={{ y: -48, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -48, opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed top-16 left-0 right-0 z-40 flex justify-center px-3" style={{ pointerEvents: 'auto' }}>
          <div className="flex items-center gap-0.5 px-2 py-1.5 rounded-full overflow-x-auto max-w-full"
        style={{ background: 'hsl(var(--card) / 0.92)', border: '1px solid hsl(var(--primary) / 0.2)', backdropFilter: 'blur(12px)', boxShadow: '0 4px 24px hsl(var(--background) / 0.6)', scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch' }}>
            {SECTIONS.map((s) =>
          <button key={s.id}
          onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0"
          style={{ background: active === s.id ? 'hsl(var(--primary) / 0.15)' : 'transparent', color: active === s.id ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))', border: active === s.id ? '1px solid hsl(var(--primary) / 0.4)' : '1px solid transparent' }}>
                {s.label}
              </button>
          )}
          </div>
        </motion.nav>
      }
    </AnimatePresence>);

}

// ─── Animated counter hook ────────────────────────────────────────────────────
function useCounter(target: number, inView: boolean) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView || target === 0) return;
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1400, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(e * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target]);
  return val;
}

// ─── Emergency Scenario Simulator ────────────────────────────────────────────
type ZoneState = 'normal' | 'alert' | 'evacuate' | 'silent';
const SCENARIOS: { id: string; label: string; trigger: string; zones: { id: string; name: string; state: ZoneState; floor: string }[] }[] = [
  {
    id: 'fire-b2',
    label: 'Fire — basement car park',
    trigger: 'Fire panel dry-contact: Zone B2',
    zones: [
      { id: 'z1', name: 'Basement B2', state: 'evacuate', floor: 'B2' },
      { id: 'z2', name: 'Basement B1', state: 'evacuate', floor: 'B1' },
      { id: 'z3', name: 'Ground lobby', state: 'alert', floor: 'G' },
      { id: 'z4', name: 'Retail floor 1', state: 'alert', floor: '1' },
      { id: 'z5', name: 'Retail floor 2', state: 'normal', floor: '2' },
      { id: 'z6', name: 'Office tower', state: 'normal', floor: 'T' },
      { id: 'z7', name: 'Rooftop plant', state: 'silent', floor: 'R' },
      { id: 'z8', name: 'Service corridors', state: 'evacuate', floor: 'SVC' },
    ],
  },
  {
    id: 'security',
    label: 'Security alert — concourse',
    trigger: 'Operator broadcast: Concourse zones',
    zones: [
      { id: 'z1', name: 'Main concourse', state: 'alert', floor: 'G' },
      { id: 'z2', name: 'Gate A1–A6', state: 'alert', floor: 'G' },
      { id: 'z3', name: 'Gate B1–B6', state: 'normal', floor: 'G' },
      { id: 'z4', name: 'Retail airside', state: 'alert', floor: 'G' },
      { id: 'z5', name: 'Arrivals hall', state: 'normal', floor: 'L1' },
      { id: 'z6', name: 'Staff zones', state: 'evacuate', floor: 'SVC' },
      { id: 'z7', name: 'Car park', state: 'normal', floor: 'P' },
      { id: 'z8', name: 'Check-in hall', state: 'normal', floor: 'G' },
    ],
  },
  {
    id: 'gas-leak',
    label: 'Gas detection — kitchen zone',
    trigger: 'Sensor trigger: Gas detector KZ-04',
    zones: [
      { id: 'z1', name: 'Kitchen zone A', state: 'evacuate', floor: 'G' },
      { id: 'z2', name: 'Kitchen zone B', state: 'evacuate', floor: 'G' },
      { id: 'z3', name: 'Staff canteen', state: 'alert', floor: 'G' },
      { id: 'z4', name: 'Loading dock', state: 'alert', floor: 'G' },
      { id: 'z5', name: 'Dining floor', state: 'normal', floor: '1' },
      { id: 'z6', name: 'Office floors', state: 'normal', floor: '2–5' },
      { id: 'z7', name: 'Retail units', state: 'normal', floor: 'G' },
      { id: 'z8', name: 'Plant room', state: 'silent', floor: 'R' },
    ],
  },
];

function EmergencyScenario() {
  const [active, setActive] = useState(SCENARIOS[0].id);
  const [triggered, setTriggered] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const scenario = SCENARIOS.find((s) => s.id === active)!;

  useEffect(() => {
    setTriggered(false);
    setElapsed(0);
  }, [active]);

  useEffect(() => {
    if (!triggered) return;
    const start = Date.now();
    const t = setInterval(() => {
      const ms = Date.now() - start;
      setElapsed(ms);
      if (ms >= 3000) clearInterval(t);
    }, 50);
    return () => clearInterval(t);
  }, [triggered]);

  const stateColor: Record<ZoneState, string> = {
    evacuate: 'hsl(var(--destructive))',
    alert: 'hsl(var(--accent))',
    normal: 'hsl(var(--primary))',
    silent: 'hsl(var(--muted-foreground))',
  };
  const stateBg: Record<ZoneState, string> = {
    evacuate: 'hsl(var(--destructive) / 0.12)',
    alert: 'hsl(var(--accent) / 0.12)',
    normal: 'hsl(var(--primary) / 0.08)',
    silent: 'hsl(var(--muted))',
  };
  const stateLabel: Record<ZoneState, string> = {
    evacuate: 'EVACUATE',
    alert: 'ALERT',
    normal: 'NORMAL',
    silent: 'NO SPEAKERS',
  };

  return (
    <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid hsl(var(--primary) / 0.2)', background: 'hsl(var(--card))' }}>
      {/* Header bar */}
      <div className="flex items-center justify-between gap-4 px-5 py-3 flex-wrap"
        style={{ background: 'hsl(var(--surface-deeper))', borderBottom: '1px solid hsl(var(--primary) / 0.15)' }}>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: triggered ? 'hsl(var(--destructive))' : 'hsl(var(--primary))', boxShadow: triggered ? '0 0 8px hsl(var(--destructive))' : 'none' }} />
          <span className="text-xs font-mono font-bold" style={{ color: 'hsl(var(--foreground))' }}>
            WAVMerlaud — Emergency Voice Simulator
          </span>
        </div>
        {triggered && (
          <span className="text-xs font-mono" style={{ color: 'hsl(var(--muted-foreground))' }}>
            T+{(elapsed / 1000).toFixed(1)}s
          </span>
        )}
      </div>

      <div className="p-5 flex flex-col gap-5">
        {/* Scenario selector */}
        <div className="flex flex-wrap gap-2">
          {SCENARIOS.map((s) => (
            <button key={s.id} onClick={() => setActive(s.id)}
              className="text-xs px-3 py-1.5 rounded-full font-semibold transition-all duration-150"
              style={{
                background: active === s.id ? 'hsl(var(--primary))' : 'hsl(var(--muted))',
                color: active === s.id ? 'hsl(var(--primary-foreground))' : 'hsl(var(--muted-foreground))',
                border: `1px solid ${active === s.id ? 'hsl(var(--primary))' : 'hsl(var(--border))'}`,
              }}>
              {s.label}
            </button>
          ))}
        </div>

        {/* Trigger info */}
        <div className="flex items-center gap-3 p-3 rounded-lg"
          style={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}>
          <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 shrink-0" aria-hidden="true"
            style={{ color: 'hsl(var(--accent))' }}>
            <path d="M8 1v7M8 11v1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <span className="text-xs font-mono" style={{ color: 'hsl(var(--muted-foreground))' }}>
            {scenario.trigger}
          </span>
        </div>

        {/* Zone grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {scenario.zones.map((zone, i) => {
            const show = triggered && elapsed > i * 200;
            const currentState: ZoneState = show ? zone.state : 'normal';
            return (
              <motion.div key={zone.id}
                animate={{ borderColor: show ? stateColor[zone.state] : 'hsl(var(--border))' }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="flex flex-col gap-1.5 p-3 rounded-xl"
                style={{ background: show ? stateBg[zone.state] : 'hsl(var(--background))', border: `1px solid ${show ? stateColor[zone.state] : 'hsl(var(--border))'}`, transition: 'background 0.3s' }}>
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-mono px-1.5 py-0.5 rounded"
                    style={{ background: 'hsl(var(--muted))', color: 'hsl(var(--muted-foreground))' }}>
                    {zone.floor}
                  </span>
                  {show && zone.state === 'evacuate' && (
                    <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 0.8, repeat: Infinity }}
                      className="w-2 h-2 rounded-full shrink-0"
                      // eslint-disable-next-line security/detect-object-injection
                      style={{ background: stateColor[currentState] }} />
                  )}
                  {show && zone.state === 'alert' && (
                    // eslint-disable-next-line security/detect-object-injection
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ background: stateColor[currentState] }} />
                  )}
                </div>
                <div className="text-xs font-semibold leading-tight" style={{ color: 'hsl(var(--foreground))' }}>
                  {zone.name}
                </div>
                <div className="text-xs font-bold" style={{ color: show ? stateColor[zone.state] : 'hsl(var(--muted-foreground))' }}>
                  {show ? stateLabel[zone.state] : '—'}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Trigger button */}
        <div className="flex items-center gap-4 flex-wrap">
          <button
            onClick={() => { setTriggered(false); setTimeout(() => setTriggered(true), 50); setElapsed(0); }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold transition-all duration-150"
            style={{ background: 'hsl(var(--destructive))', color: 'hsl(var(--destructive-foreground))', boxShadow: triggered ? '0 0 20px hsl(var(--destructive) / 0.4)' : 'none' }}>
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4" aria-hidden="true">
              <path d="M8 1v6l3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            Trigger emergency
          </button>
          {triggered && elapsed >= 3000 && (
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="text-xs font-semibold" style={{ color: 'hsl(var(--primary))' }}>
              ✓ All zones routed in {(elapsed / 1000).toFixed(1)}s — audit log written
            </motion.span>
          )}
          <button onClick={() => { setTriggered(false); setElapsed(0); }}
            className="text-xs font-medium transition-colors duration-150"
            style={{ color: 'hsl(var(--muted-foreground))' }}>
            Reset
          </button>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 pt-1">
          {(Object.entries(stateLabel) as [ZoneState, string][]).map(([state, label]) => (
            <div key={state} className="flex items-center gap-1.5">
              {/* eslint-disable-next-line security/detect-object-injection */}
              <span className="w-2.5 h-2.5 rounded-sm" style={{ background: stateColor[state] }} />
              <span className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── FAQ Section ─────────────────────────────────────────────────────────────
function FaqSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      id="faq"
      ref={ref}
      className="py-24 lg:py-32"
      style={{ background: 'hsl(var(--surface-l1))', borderTop: '1px solid hsl(var(--black) / 0.50)' }}>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-col gap-16">
          
          {/* Section header */}
          <motion.div variants={fadeUp} className="flex flex-col gap-4 max-w-2xl">
            <div className="flex items-center gap-3">
              <div className="w-8 h-px" style={{ background: 'hsl(var(--primary))' }} />
              <span
                className="text-xs font-semibold tracking-widest uppercase"
                style={{ color: 'hsl(var(--primary))' }}>
                
                {technology_faq.eyebrow}
              </span>
            </div>
            <h2
              className="text-3xl md:text-4xl font-black"
              style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--grey-high))' }}>
              
              {technology_faq.heading}
            </h2>
            <p className="text-base leading-relaxed" style={{ color: 'hsl(var(--grey-mid))' }}>
              {technology_faq.intro}
            </p>
          </motion.div>

          {/* FAQ accordion */}
          <div className="flex flex-col gap-3 max-w-4xl">
            {technology_faq.items.map((item, i) => {
              const isOpen = openId === item.id;
              return (
                <motion.div
                  key={item.id}
                  variants={fadeUp}
                  className="rounded-xl overflow-hidden"
                  style={{
                    background: 'hsl(var(--surface-l2))',
                    border: `1px solid hsl(var(--primary) / ${isOpen ? '0.35' : '0.12'})`,
                    transition: 'border-color 0.2s'
                  }}>
                  
                  {/* Top accent line on open */}
                  {isOpen &&
                  <div
                    className="h-0.5 w-full"
                    style={{ background: 'linear-gradient(90deg, hsl(var(--primary)), hsl(var(--accent)), transparent)' }} />

                  }

                  <button
                    className="w-full flex items-start gap-5 px-6 py-5 text-left"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${item.id}`}>
                    
                    {/* Index number */}
                    <span
                      className="shrink-0 text-xs font-black font-mono mt-0.5 w-6 text-right"
                      style={{ color: 'hsl(var(--grey-dim))' }}>
                      
                      {String(i + 1).padStart(2, '0')}
                    </span>

                    <span
                      className="flex-1 text-sm font-semibold leading-snug"
                      style={{ color: isOpen ? 'hsl(var(--primary))' : 'hsl(var(--grey-high))', transition: 'color 0.2s' }}>
                      
                      {item.question}
                    </span>

                    <motion.div
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.22 }}
                      className="shrink-0 w-5 h-5 flex items-center justify-center mt-0.5"
                      style={{ color: isOpen ? 'hsl(var(--primary))' : 'hsl(var(--grey-dim))' }}>
                      
                      <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4" aria-hidden="true">
                        <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                      </svg>
                    </motion.div>
                  </button>

                  {/* Answer always in HTML for crawlers — CSS controls visibility */}
                  <div
                    id={`faq-answer-${item.id}`}
                    style={{
                      maxHeight: isOpen ? '600px' : '0',
                      opacity: isOpen ? 1 : 0,
                      overflow: 'hidden',
                      transition: 'max-height 0.28s ease-in-out, opacity 0.22s ease-in-out',
                    }}>
                    <div className="px-4 sm:px-6 pb-6 sm:pl-[4.25rem]">
                      <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--grey-mid))' }}>
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </motion.div>);

            })}
          </div>

          {/* Bottom prompt */}
          <motion.div variants={fadeUp} className="flex items-center gap-4 max-w-4xl">
            <div className="w-8 h-px shrink-0" style={{ background: 'hsl(var(--primary) / 0.4)' }} />
            <p className="text-sm" style={{ color: 'hsl(var(--grey-dim))' }}>
              Have a question not listed here?{' '}
              <Link
                to="/contact"
                className="font-semibold transition-colors duration-150"
                style={{ color: 'hsl(var(--primary))' }}
                onMouseEnter={(e) => {(e.currentTarget as HTMLElement).style.color = 'hsl(var(--accent))';}}
                onMouseLeave={(e) => {(e.currentTarget as HTMLElement).style.color = 'hsl(var(--primary))';}}>
                Contact our technical team →
              </Link>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>);

}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function TechnologyPage() {
  const archRef = useRef<HTMLDivElement>(null);
  const capRef = useRef<HTMLDivElement>(null);
  const supervisionRef = useRef<HTMLElement>(null);
  const complianceRef = useRef<HTMLDivElement>(null);
  const intRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  const archInView = useInView(archRef, { once: true, margin: '-80px' });
  const capInView = useInView(capRef, { once: true, margin: '-80px' });
  const supervisionInView = useInView(supervisionRef, { once: true, margin: '-80px' });
  const complianceInView = useInView(complianceRef, { once: true, margin: '-80px' });
  const intInView = useInView(intRef, { once: true, margin: '-80px' });

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Per-capability counters
  const cap0Ref = useRef<HTMLDivElement>(null);
  const cap1Ref = useRef<HTMLDivElement>(null);
  const cap2Ref = useRef<HTMLDivElement>(null);
  const cap3Ref = useRef<HTMLDivElement>(null);
  const cap0InView = useInView(cap0Ref, { once: true });
  const cap1InView = useInView(cap1Ref, { once: true });
  const cap2InView = useInView(cap2Ref, { once: true });
  const cap3InView = useInView(cap3Ref, { once: true });
  const capRefs = [cap0Ref, cap1Ref, cap2Ref, cap3Ref];
  const capInViews = [cap0InView, cap1InView, cap2InView, cap3InView];

  // Layer accordion state
  const [openLayer, setOpenLayer] = useState(0);

  
  return (
    <>
      <Helmet>
        <title>EN54-16 IP Public Address &amp; Voice Alarm Technology — WAVMerlaud Audio OS</title>
        <meta name="description" content="WAVMerlaud Audio OS: EN54-16 and EN54-24 certified IP PA and voice alarm platform. Sub-10ms latency, continuous per-speaker supervision, 10–10,000+ zones, BACnet/Modbus/KNX integration. Technical architecture and specifications." />
        <link rel="canonical" href={techUrl} />
        <meta name="keywords" content="EN54-16 voice alarm system, IP public address system, VACIE certification, EN54-24 loudspeaker, PAVA system, voice alarm control equipment, IP PA architecture, BACnet PA integration, emergency voice alarm" />
        <meta property="og:title" content="EN54-16 IP Public Address &amp; Voice Alarm Technology — WAVMerlaud Audio OS" />
        <meta property="og:description" content="WAVMerlaud Audio OS: EN54-16 and EN54-24 certified IP PA and voice alarm platform. Sub-10ms latency, continuous per-speaker supervision, 10–10,000+ zones." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={techUrl} />
        <meta property="og:image" content={`${site}/og-image.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="WAVMerlaud Audio OS — EN54-16 IP PA and Voice Alarm Technology" />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:site_name" content="WAVMerlaud" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="EN54-16 IP Public Address &amp; Voice Alarm Technology — WAVMerlaud Audio OS" />
        <meta name="twitter:description" content="WAVMerlaud Audio OS: EN54-16 and EN54-24 certified IP PA and voice alarm platform. Sub-10ms latency, continuous per-speaker supervision." />
        <meta name="twitter:image" content={`${site}/og-image.png`} />
        <meta name="twitter:image:alt" content="WAVMerlaud Audio OS — EN54-16 IP PA and Voice Alarm Technology" />
        <script type="application/ld+json">{JSON.stringify(techJsonLd).replace(/</g, '\\u003c')}</script>
        <script type="application/ld+json">{JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            '@id': `${techUrl}#faq-content`,
            mainEntity: technology_faq.items.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: { '@type': 'Answer', text: item.answer }
            }))
          }).replace(/</g, '\\u003c')}</script>
      </Helmet>

      <SubNav />

      <main className="overflow-x-hidden">

        {/* ── TRACK SEAM ────────────────────────────────────────────────────── */}
        <div
          className="py-4 text-center"
          style={{ background: 'hsl(var(--surface-l0))', borderBottom: '1px solid hsl(var(--white) / 0.04)' }}>
          <p className="text-xs leading-relaxed" style={{ color: 'hsl(var(--grey-dim))' }}>
            Looking for the homepage overview?{' '}
            <a href="/" style={{ color: 'hsl(var(--primary))' }}>
              Start here →
            </a>
            {' '}or jump to{' '}
            <a href="#supervision" style={{ color: 'hsl(var(--primary))' }}>
              line supervision
            </a>
            {', '}
            <a href="#compliance" style={{ color: 'hsl(var(--primary))' }}>
              EN54 compliance
            </a>
            {', or '}
            <a href="#emergency" style={{ color: 'hsl(var(--primary))' }}>
              emergency voice
            </a>
            .
          </p>
        </div>

        {/* ── HERO ─────────────────────────────────────────────────────────── */}
        <section
          ref={heroRef}
          className="relative min-h-screen flex items-center overflow-hidden"
          style={{ paddingTop: '94px' }}>

          {/* Section base colour */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'hsl(var(--surface-deeper))' }} />

          {/* Faders image — right 45% of the section only (~55% smaller than full-bleed) */}
          <div className="absolute inset-0 pointer-events-none hidden lg:block" style={{ left: '55%' }}>
            <img
              src="/airo-assets/images/uploads/hero-e3cd21cpcm-1790837685933-file-rvx8kjx4m3"
              alt=""
              className="w-full h-full"
              style={{ objectFit: 'cover', objectPosition: 'left center', display: 'block' }}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              width={1920}
              height={1080}
            />
          </div>

          {/* Mobile: full dark veil */}
          <div className="absolute inset-0 pointer-events-none lg:hidden"
            style={{ background: 'hsl(var(--surface-deeper) / 0.95)' }} />

          {/* Desktop: gradient wash — solid dark left column, feathers into image at the 55% seam */}
          <div className="absolute inset-0 pointer-events-none hidden lg:block"
            style={{ background: 'linear-gradient(to right, hsl(var(--surface-deeper)) 0%, hsl(var(--surface-deeper)) 50%, hsl(var(--surface-deeper) / 0.80) 58%, hsl(var(--surface-deeper) / 0.25) 68%, transparent 80%)' }} />

          {/* Bottom fade into next section */}
          <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
            style={{ background: 'linear-gradient(to bottom, transparent, hsl(var(--surface-deeper)))' }} />

          {/* Opal-style spotlight — large asymmetric lime orb behind text column */}
          <div className="absolute pointer-events-none"
            style={{ top: '-15%', left: '-18%', width: '75%', height: '130%', background: 'radial-gradient(ellipse 52% 58% at 36% 46%, hsl(var(--primary) / 0.11) 0%, hsl(var(--primary) / 0.04) 42%, transparent 68%)' }} />
          {/* Secondary amber orb — lower, offset */}
          <div className="absolute pointer-events-none"
            style={{ top: '60%', left: '5%', width: '45%', height: '55%', background: 'radial-gradient(ellipse 58% 52% at 32% 48%, hsl(var(--accent) / 0.08) 0%, transparent 65%)' }} />

          {/* Text content */}
          <motion.div
            style={{ opacity: heroOpacity, position: 'relative', zIndex: 3, minHeight: 'calc(100vh - 72px)' }}
            className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full py-16 lg:py-0">

            <div className="flex items-center h-full" style={{ minHeight: 'calc(100vh - 72px)' }}>
              <div className="flex flex-col gap-8 w-full max-w-lg lg:max-w-[48%]">

                {/* Eyebrow */}
                <motion.div initial="hidden" animate="visible" variants={stagger}>
                  <motion.div variants={fadeUp} className="flex items-center gap-3">
                    <div className="w-8 h-px shrink-0" style={{ background: 'hsl(var(--primary))' }} />
                    <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'hsl(var(--primary))' }}>
                      {technology.hero.eyebrow}
                    </span>
                  </motion.div>
                </motion.div>

                {/* Headline */}
                <motion.h1
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight"
                  style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                  {technology.hero.headline}
                </motion.h1>

                {/* Body */}
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.35 }}
                  className="text-base lg:text-lg leading-relaxed"
                  style={{ color: 'hsl(var(--foreground) / 0.70)' }}>
                  {technology.hero.body}
                </motion.p>

                {/* Stat strip */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.45 }}
                  className="flex items-center gap-6">
                  {[
                    { val: '<10ms', label: 'Latency' },
                    { val: 'EN54', label: 'Certified' },
                    { val: '10K+', label: 'Zones' },
                  ].map((s, i) => (
                    <div key={s.label} className="flex items-center gap-6">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xl font-black leading-none"
                          style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--accent))' }}>
                          {s.val}
                        </span>
                        <span className="text-[0.7rem] uppercase tracking-wider"
                          style={{ color: 'hsl(var(--foreground) / 0.45)' }}>
                          {s.label}
                        </span>
                      </div>
                      {i < 2 && <div className="w-px h-8 shrink-0" style={{ background: 'hsl(var(--primary) / 0.3)' }} />}
                    </div>
                  ))}
                </motion.div>

                {/* CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.55 }}>
                  <Link to="/contact"
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-lg text-sm font-bold transition-all duration-200"
                    style={{ background: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.filter = 'brightness(0.88)'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.filter = 'none'; }}>
                    Book a Site Assessment
                  </Link>
                </motion.div>

                {/* Live indicator */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  className="flex items-center gap-2">
                  <motion.div className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ background: 'hsl(var(--primary))' }}
                    animate={{ opacity: [1, 0.2, 1] }}
                    transition={{ duration: 1.6, repeat: Infinity }} />
                  <span className="text-[0.68rem] font-mono tracking-widest uppercase"
                    style={{ color: 'hsl(var(--primary) / 0.7)' }}>
                    PITX · Live Data Analytics
                  </span>
                </motion.div>

              </div>
            </div>
          </motion.div>
        </section>

        <WaveDivider />

        {/* ── ARCHITECTURE ─────────────────────────────────────────────────── */}
        <section id="architecture" ref={archRef} className="relative py-24 lg:py-32 overflow-hidden" style={{ background: 'hsl(var(--muted))' }}>
          {/* Opal-style spotlight — large asymmetric lime orb, offset upper-right */}
          <div className="absolute pointer-events-none" style={{ top: '-20%', right: '-10%', width: '75%', height: '110%', background: 'radial-gradient(ellipse 50% 55% at 72% 32%, hsl(var(--primary) / 0.09) 0%, hsl(var(--primary) / 0.03) 45%, transparent 68%)' }} />
          {/* Floor glow — amber, bleeds up from bottom-left */}
          <div className="absolute pointer-events-none" style={{ bottom: '-15%', left: '-5%', width: '55%', height: '55%', background: 'radial-gradient(ellipse 58% 52% at 28% 80%, hsl(var(--accent) / 0.06) 0%, transparent 65%)' }} />
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" animate={archInView ? 'visible' : 'hidden'} className="flex flex-col gap-16">

              <motion.div variants={fadeUp} className="flex flex-col gap-4 max-w-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px" style={{ background: 'hsl(var(--primary))' }} />
                  <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'hsl(var(--primary))' }}>
                    {technology.architecture.eyebrow}
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-black"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                  {technology.architecture.headline}
                </h2>
                <p className="text-base leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                  {technology.architecture.body}
                </p>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
                {/* Accordion layer cards — inline content */}
                <div className="lg:col-span-3 flex flex-col gap-4">
                  {technology.architecture.layers.map((layer, i) => {
                    const color = i === 1 ? 'var(--accent)' : 'var(--primary)';
                    const isOpen = openLayer === i;
                    return (
                      <motion.div key={layer.id} variants={fadeUp}
                      className="relative rounded-xl overflow-hidden"
                      style={{
                        background: 'hsl(var(--white) / 0.03)',
                        border: `1px solid hsl(${color} / ${isOpen ? '0.35' : '0.12'})`,
                        backdropFilter: 'blur(16px)',
                        boxShadow: isOpen ? `0 0 0 1px hsl(${color} / 0.18), 0 8px 24px hsl(var(--black) / 0.55), 0 20px 60px hsl(var(--black) / 0.35)` : 'var(--shadow-card-float)',
                        transition: 'border-color 0.2s, box-shadow 0.2s'
                      }}>
                        <div className="absolute top-0 left-0 right-0 h-px pointer-events-none"
                        style={{ background: `linear-gradient(90deg, transparent 5%, hsl(${color} / ${isOpen ? '0.35' : '0.18'}) 50%, transparent 95%)` }} />
                        <button className="w-full flex items-center gap-5 p-6 text-left"
                        onClick={() => setOpenLayer(isOpen ? -1 : i)} aria-expanded={isOpen}>
                          <span className="text-4xl font-black leading-none shrink-0 w-12"
                          style={{ fontFamily: 'var(--font-heading)', color: `hsl(${color} / 0.22)` }}>
                            {layer.number}
                          </span>
                          <div className="flex-1 min-w-0">
                            <div className="text-lg font-bold leading-tight"
                            style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                              {layer.name}
                            </div>
                            <div className="text-sm font-medium mt-0.5" style={{ color: `hsl(${color})` }}>
                              {layer.subtitle}
                            </div>
                          </div>
                          <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }}
                          className="shrink-0 w-5 h-5 flex items-center justify-center"
                          style={{ color: `hsl(${color})` }}>
                            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                              <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </motion.div>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen &&
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: 'easeInOut' as const }}
                          className="overflow-hidden">
                              <div className="px-6 pb-6 flex flex-col gap-4">
                                <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                                  {layer.description}
                                </p>
                                <div className="grid grid-cols-2 gap-2">
                                  {layer.specs.map((spec) =>
                                <div key={spec.id} className="flex flex-col gap-0.5 px-3 py-2.5 rounded-lg"
                                style={{
                                  background: 'hsl(var(--white) / 0.04)',
                                  border: `1px solid hsl(${color} / 0.14)`,
                                  backdropFilter: 'blur(8px)'
                                }}>
                                      <span className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>
                                        {spec.label}
                                      </span>
                                      <span className="text-xs font-bold font-mono" style={{ color: `hsl(${color})` }}>
                                        {spec.value}
                                      </span>
                                    </div>
                                )}
                                </div>
                              </div>
                            </motion.div>
                          }
                        </AnimatePresence>
                      </motion.div>);

                  })}
                </div>

                {/* Sticky diagram */}
                <motion.div variants={fadeUp} className="lg:col-span-2 lg:sticky lg:top-28">
                  <HeroNetworkDiagram />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        <WaveDivider flip />

        {/* ── TECHNICAL CAPABILITIES ───────────────────────────────────────── */}
        <section id="capabilities" ref={capRef} className="relative py-24 lg:py-32 overflow-hidden cv-auto" style={{ background: 'hsl(var(--background))' }}>
          {/* Opal-style spotlight — large asymmetric lime orb, offset upper-left */}
          <div className="absolute pointer-events-none" style={{ top: '-15%', left: '-12%', width: '70%', height: '100%', background: 'radial-gradient(ellipse 52% 58% at 32% 38%, hsl(var(--primary) / 0.10) 0%, hsl(var(--primary) / 0.03) 45%, transparent 68%)' }} />
          {/* Secondary amber orb — lower right */}
          <div className="absolute pointer-events-none" style={{ bottom: '-10%', right: '-8%', width: '55%', height: '60%', background: 'radial-gradient(ellipse 55% 50% at 70% 72%, hsl(var(--accent) / 0.07) 0%, transparent 65%)' }} />
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" animate={capInView ? 'visible' : 'hidden'} className="flex flex-col gap-16">

              <motion.div variants={fadeUp} className="flex flex-col gap-4 max-w-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px" style={{ background: 'hsl(var(--primary))' }} />
                  <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'hsl(var(--primary))' }}>
                    {technology.capabilities.eyebrow}
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-black"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                  {technology.capabilities.headline}
                </h2>
              </motion.div>

              {/* Metric cards — inline content, per-card counter ref */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {technology.capabilities.items.map((cap, i) => {
                  const numericVal = parseFloat(cap.value.replace(/[^0-9.]/g, '')) || 0;
                  const prefix = cap.value.match(/^[^0-9]*/)?.[0] ?? '';
                  const suffix = cap.value.match(/[^0-9.]+$/)?.[0] ?? '';
                  // eslint-disable-next-line react-hooks/rules-of-hooks
                  // eslint-disable-next-line security/detect-object-injection
                  const counted = useCounter(numericVal, capInViews[i]);
                  // Show the real value from content as the static HTML baseline (for crawlers).
                  // Once JS fires and the counter starts, it animates from 0.
                  const displayStr = numericVal === 0
                    ? cap.value
                    : counted > 0
                    ? `${prefix}${counted}${suffix}`
                    : cap.value;
                  // eslint-disable-next-line security/detect-object-injection
                  const capRef = capRefs[i];
                  return (
                    <motion.div key={cap.id} ref={capRef} variants={fadeUp}
                    className="card-float relative flex flex-col gap-5 p-7 rounded-xl overflow-hidden"
                    style={{
                      background: 'hsl(var(--white) / 0.03)',
                      border: '1px solid hsl(var(--white) / 0.08)',
                      backdropFilter: 'blur(18px)',
                    }}>
                      <div className="absolute top-0 left-0 right-0 h-px pointer-events-none" style={{
                        background: i % 2 === 0 ?
                        'linear-gradient(90deg, transparent 5%, hsl(var(--primary) / 0.35) 50%, transparent 95%)' :
                        'linear-gradient(90deg, transparent 5%, hsl(var(--accent) / 0.35) 50%, transparent 95%)'
                      }} />
                      <div className="absolute top-3 right-3 w-4 h-4" style={{
                        borderTop: '1.5px solid hsl(var(--primary) / 0.35)',
                        borderRight: '1.5px solid hsl(var(--primary) / 0.35)'
                      }} />
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-black leading-none tabular-nums"
                        style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--accent))' }}>
                          {displayStr}
                        </span>
                        <span className="text-base font-bold" style={{ color: 'hsl(var(--primary))' }}>
                          {cap.unit}
                        </span>
                      </div>
                      <div className="flex flex-col gap-2">
                        <h3 className="text-base font-bold"
                        style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                          {cap.title}
                        </h3>
                        <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                          {cap.description}
                        </p>
                      </div>
                    </motion.div>);

                })}
              </div>
            </motion.div>
          </div>
        </section>

        <WaveDivider />

        {/* ── LINE SUPERVISION ─────────────────────────────────────────────── */}
        <section
          id="supervision"
          ref={supervisionRef}
          className="relative py-24 lg:py-32 overflow-hidden"
          style={{ background: 'hsl(var(--surface-l0))', borderTop: '1px solid hsl(var(--black) / 0.60)', boxShadow: 'inset 0 4px 24px hsl(var(--black) / 0.30)' }}>
          {/* Opal-style spotlight — large asymmetric amber orb, offset upper-left */}
          <div className="absolute pointer-events-none" style={{ top: '-20%', left: '-15%', width: '80%', height: '110%', background: 'radial-gradient(ellipse 52% 58% at 30% 38%, hsl(var(--accent) / 0.10) 0%, hsl(var(--accent) / 0.03) 45%, transparent 68%)' }} />
          {/* Secondary lime orb — lower right */}
          <div className="absolute pointer-events-none" style={{ bottom: '-10%', right: '-5%', width: '55%', height: '60%', background: 'radial-gradient(ellipse 50% 48% at 68% 72%, hsl(var(--primary) / 0.07) 0%, transparent 65%)' }} />
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" animate={supervisionInView ? 'visible' : 'hidden'} className="flex flex-col gap-16">

              {/* Header */}
              <motion.div variants={fadeUp} className="flex flex-col gap-4 max-w-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px" style={{ background: 'hsl(var(--accent))' }} />
                  <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'hsl(var(--accent))' }}>
                    {technology.supervision.eyebrow}
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-black"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--grey-high))' }}>
                  {technology.supervision.headline}
                </h2>
                <p className="text-base leading-relaxed" style={{ color: 'hsl(var(--grey-mid))' }}>
                  {technology.supervision.body}
                </p>
                <p className="text-base font-semibold" style={{ color: 'hsl(var(--grey-high))' }}>
                  {technology.supervision.contrast}
                </p>
              </motion.div>

              {/* Two-column: fault type cards + comparison table */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

                {/* Fault type cards */}
                <motion.div variants={fadeUp} className="flex flex-col gap-4">
                  <h3 className="text-sm font-bold uppercase tracking-widest" style={{ color: 'hsl(var(--grey-dim))' }}>
                    Fault types detected and reported
                  </h3>
                  <div className="flex flex-col gap-3">
                    {technology.supervision.faultTypes.map((ft) =>
                    <div key={ft.id}
                    className="card-float-accent relative flex items-start gap-4 p-5 rounded-xl overflow-hidden"
                    style={{
                      background: 'hsl(var(--white) / 0.03)',
                      border: '1px solid hsl(var(--accent) / 0.14)',
                      backdropFilter: 'blur(16px)',
                    }}>
                        {/* Top-edge highlight */}
                        <div className="absolute top-0 left-0 right-0 h-px pointer-events-none"
                          style={{ background: 'linear-gradient(90deg, transparent 10%, hsl(var(--accent) / 0.25) 50%, transparent 90%)' }} />
                        <div className="shrink-0 px-2 py-1 rounded font-mono text-xs font-black"
                      style={{ background: 'hsl(var(--accent) / 0.12)', color: 'hsl(var(--accent))', border: '1px solid hsl(var(--accent) / 0.3)', letterSpacing: '0.06em' }}>
                          {ft.code}
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="text-sm font-bold" style={{ color: 'hsl(var(--grey-high))' }}>
                            {ft.label}
                          </span>
                          <span className="text-xs leading-relaxed" style={{ color: 'hsl(var(--grey-mid))' }}>
                            {ft.description}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>

                {/* Comparison table */}
                <motion.div variants={fadeUp} className="flex flex-col gap-4">
                  <h3 className="text-sm font-bold uppercase tracking-widest" style={{ color: 'hsl(var(--grey-dim))' }}>
                    WAVMerlaud vs conventional EN54 monitoring
                  </h3>
                  <div className="rounded-xl overflow-hidden overflow-x-auto" style={{ border: '1px solid hsl(var(--white) / 0.07)' }}>
                    <div style={{ minWidth: '360px' }}>
                    {/* Table header */}
                    <div className="grid grid-cols-3 px-4 py-3"
                      style={{ background: 'hsl(var(--surface-l3))', borderBottom: '1px solid hsl(var(--white) / 0.07)' }}>
                      <span className="text-xs font-semibold" style={{ color: 'hsl(var(--grey-dim))' }}>Feature</span>
                      <span className="text-xs font-semibold text-center" style={{ color: 'hsl(var(--grey-dim))' }}>Conventional</span>
                      <span className="text-xs font-semibold text-center" style={{ color: 'hsl(var(--primary))' }}>WAVMerlaud</span>
                    </div>
                    {/* Table rows */}
                    {technology.supervision.comparisonRows.map((row, i) =>
                      <div key={row.id}
                      className="grid grid-cols-3 px-4 py-3.5 items-start"
                      style={{
                        background: i % 2 === 0 ? 'hsl(var(--surface-l2))' : 'hsl(var(--surface-l1))',
                        borderBottom: i < technology.supervision.comparisonRows.length - 1 ? '1px solid hsl(var(--white) / 0.04)' : 'none'
                      }}>
                        <span className="text-xs font-medium leading-snug" style={{ color: 'hsl(var(--grey-mid))' }}>
                          {row.feature}
                        </span>
                        <span className="text-xs leading-snug text-center px-2" style={{ color: 'hsl(var(--grey-dim))' }}>
                          {row.conventional}
                        </span>
                        <span className="text-xs font-semibold leading-snug text-center px-2" style={{ color: 'hsl(var(--primary))' }}>
                          {row.wavmerlaud}
                        </span>
                      </div>
                      )}
                    </div>
                  </div>
                </motion.div>

              </div>

            </motion.div>
          </div>
        </section>

        <WaveDivider flip />

        {/* ── COMPLIANCE ───────────────────────────────────────────────────── */}
        <section id="compliance" ref={complianceRef} className="relative py-24 lg:py-32 overflow-hidden cv-auto" style={{ background: 'hsl(var(--muted))' }}>
          {/* Opal-style spotlight — large asymmetric lime orb, offset upper-centre */}
          <div className="absolute pointer-events-none" style={{ top: '-20%', left: '10%', width: '80%', height: '100%', background: 'radial-gradient(ellipse 55% 52% at 50% 32%, hsl(var(--primary) / 0.09) 0%, hsl(var(--primary) / 0.03) 45%, transparent 68%)' }} />
          {/* Floor glow — bleeds up from bottom */}
          <div className="absolute pointer-events-none" style={{ bottom: '-10%', left: '25%', width: '50%', height: '40%', background: 'radial-gradient(ellipse 60% 50% at 50% 85%, hsl(var(--primary) / 0.06) 0%, transparent 65%)' }} />
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" animate={complianceInView ? 'visible' : 'hidden'} className="flex flex-col gap-16">

              <motion.div variants={fadeUp} className="flex flex-col gap-4 max-w-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px" style={{ background: 'hsl(var(--primary))' }} />
                  <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'hsl(var(--primary))' }}>
                    {technology.compliance.eyebrow}
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-black"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                  {technology.compliance.headline}
                </h2>
                <p className="text-base leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                  {technology.compliance.body}
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {technology.compliance.standards.map((std) =>
                <motion.div key={std.id} variants={fadeUp}
                className="card-float relative flex flex-col gap-4 p-7 rounded-xl overflow-hidden"
                style={{
                  background: 'hsl(var(--white) / 0.03)',
                  border: '1px solid hsl(var(--white) / 0.08)',
                  backdropFilter: 'blur(18px)',
                }}>
                    {/* Top-edge highlight */}
                    <div className="absolute top-0 left-0 right-0 h-px pointer-events-none"
                      style={{ background: 'linear-gradient(90deg, transparent 10%, hsl(var(--primary) / 0.28) 50%, transparent 90%)' }} />
                    <div className="flex items-start justify-between gap-4">
                      <div className="shrink-0 px-3 py-2 rounded-lg font-mono text-sm font-black"
                    style={{ background: 'hsl(var(--primary) / 0.1)', color: 'hsl(var(--primary))', border: '1px solid hsl(var(--primary) / 0.3)', letterSpacing: '0.04em' }}>
                        {std.code}
                      </div>
                      <div className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center"
                    style={{ background: 'hsl(var(--primary) / 0.12)', border: '1px solid hsl(var(--primary) / 0.3)' }}>
                        <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
                          <path d="M3 8l3.5 3.5L13 5" stroke="hsl(var(--primary))" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    </div>
                    <h3 className="text-base font-bold leading-snug"
                  style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                      {std.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                      {std.description}
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </section>

        <WaveDivider flip />

        {/* ── INTEGRATION ──────────────────────────────────────────────────── */}
        <section id="integration" ref={intRef} className="relative py-24 lg:py-32 overflow-hidden cv-auto" style={{ background: 'hsl(var(--background))' }}>
          {/* Opal-style spotlight — large asymmetric lime orb, offset upper-right */}
          <div className="absolute pointer-events-none" style={{ top: '-15%', right: '-12%', width: '75%', height: '100%', background: 'radial-gradient(ellipse 50% 55% at 72% 32%, hsl(var(--primary) / 0.09) 0%, hsl(var(--primary) / 0.03) 45%, transparent 68%)' }} />
          {/* Secondary amber orb — lower left */}
          <div className="absolute pointer-events-none" style={{ bottom: '-15%', left: '-8%', width: '60%', height: '65%', background: 'radial-gradient(ellipse 55% 52% at 28% 75%, hsl(var(--accent) / 0.07) 0%, transparent 65%)' }} />
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" animate={intInView ? 'visible' : 'hidden'} className="flex flex-col gap-16">

              {/* Section header */}
              <motion.div variants={fadeUp} className="flex flex-col gap-5 max-w-3xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px" style={{ background: 'hsl(var(--primary))' }} />
                  <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'hsl(var(--primary))' }}>
                    {technology.integration.eyebrow}
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-black"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                  {technology.integration.headline}
                </h2>
                <p className="text-base leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                  {technology.integration.body}
                </p>
              </motion.div>

              {/* WAVMerlaud hub badge */}
              <motion.div variants={fadeUp} className="flex justify-center">
                <div className="relative flex items-center gap-3 px-7 py-3.5 rounded-full"
                style={{ background: 'hsl(var(--primary) / 0.1)', border: '1.5px solid hsl(var(--primary) / 0.5)' }}>
                  <motion.div className="absolute inset-0 rounded-full pointer-events-none"
                  style={{ border: '1px solid hsl(var(--primary) / 0.25)' }}
                  animate={{ scale: [1, 1.12, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2.8, repeat: Infinity }} />
                  <motion.div className="w-2 h-2 rounded-full shrink-0"
                  style={{ background: 'hsl(var(--primary))' }}
                  animate={{ opacity: [1, 0.25, 1] }} transition={{ duration: 1.4, repeat: Infinity }} />
                  <span className="text-sm font-black tracking-widest uppercase"
                  style={{ color: 'hsl(var(--primary))', fontFamily: 'var(--font-heading)' }}>
                    WAVMerlaud — Open Integration Platform
                  </span>
                </div>
              </motion.div>

              {/* Category grid — 6 categories, 2 cols on md, 3 on lg */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {technology.integration.categories.map((cat, ci) => {
                  const isAccent = cat.color === 'accent';
                  const tokenColor = isAccent ? 'var(--accent)' : 'var(--primary)';
                  return (
                    <motion.div key={cat.id} variants={fadeUp}
                    className="card-float relative flex flex-col rounded-xl overflow-hidden"
                    style={{
                      background: 'hsl(var(--white) / 0.03)',
                      border: `1px solid hsl(${tokenColor} / 0.14)`,
                      backdropFilter: 'blur(18px)',
                    }}>

                      {/* Top-edge highlight — brand-coloured */}
                      <div className="absolute top-0 left-0 right-0 h-px pointer-events-none"
                      style={{ background: `linear-gradient(90deg, transparent 5%, hsl(${tokenColor} / 0.30) 50%, transparent 95%)` }} />

                      {/* Category header */}
                      <div className="flex items-center gap-3 px-5 py-4"
                      style={{ borderBottom: `1px solid hsl(${tokenColor} / 0.12)` }}>
                        <div className="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center"
                        style={{ background: `hsl(${tokenColor} / 0.12)`, border: `1px solid hsl(${tokenColor} / 0.3)` }}>
                          <div className="w-2 h-2 rounded-full" style={{ background: `hsl(${tokenColor})` }} />
                        </div>
                        <span className="text-sm font-black uppercase tracking-wider"
                        style={{ fontFamily: 'var(--font-heading)', color: `hsl(${tokenColor})` }}>
                          {cat.label}
                        </span>
                      </div>

                      {/* System rows — inline content */}
                      <div className="flex flex-col divide-y" style={{ borderColor: `hsl(${tokenColor} / 0.08)` }}>
                        {cat.systems.map((sys, si) =>
                        <motion.div key={sys.id}
                        initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }} transition={{ delay: ci * 0.05 + si * 0.04 }}
                        className="flex items-start gap-3 px-5 py-3">
                            <div className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ background: `hsl(${tokenColor} / 0.6)` }} />
                            <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                              <span className="text-sm font-semibold leading-snug"
                            style={{ color: 'hsl(var(--foreground))' }}>
                                {sys.name}
                              </span>
                              <span className="text-xs font-mono"
                            style={{ color: `hsl(${tokenColor} / 0.8)` }}>
                                {sys.detail}
                              </span>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </motion.div>);

                })}
              </div>

              {/* Bottom note */}
              <motion.div variants={fadeUp}
              className="card-float relative flex items-start gap-4 p-5 rounded-xl max-w-3xl mx-auto w-full overflow-hidden"
              style={{
                background: 'hsl(var(--white) / 0.03)',
                border: '1px solid hsl(var(--primary) / 0.14)',
                backdropFilter: 'blur(16px)',
              }}>
                {/* Top-edge highlight */}
                <div className="absolute top-0 left-0 right-0 h-px pointer-events-none"
                  style={{ background: 'linear-gradient(90deg, transparent 10%, hsl(var(--primary) / 0.28) 50%, transparent 90%)' }} />
                <div className="shrink-0 w-9 h-9 rounded-lg flex items-center justify-center mt-0.5"
                style={{ background: 'hsl(var(--primary) / 0.15)', border: '1px solid hsl(var(--primary) / 0.3)' }}>
                  <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4" aria-hidden="true">
                    <circle cx="8" cy="8" r="6" stroke="hsl(var(--primary))" strokeWidth="1.4" />
                    <path d="M8 7v4M8 5.5v.5" stroke="hsl(var(--primary))" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-bold mb-1" style={{ color: 'hsl(var(--foreground))' }}>
                    Don't see your system listed?
                  </div>
                  <div className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                    WAVMerlaud's open REST API and hardware relay interfaces support bespoke integration with virtually any building system. Contact our technical team to discuss your specific requirements.
                  </div>
                </div>
              </motion.div>

            </motion.div>
          </div>
        </section>

        {/* ── EMERGENCY VOICE ──────────────────────────────────────────────── */}
        <section id="emergency" className="relative py-24 lg:py-32 overflow-hidden cv-auto" style={{ background: 'hsl(var(--background))' }}>
          {/* Opal-style spotlight — large asymmetric red/destructive orb, offset upper-left */}
          <div className="absolute pointer-events-none" style={{ top: '-20%', left: '-15%', width: '80%', height: '110%', background: 'radial-gradient(ellipse 52% 58% at 30% 36%, hsl(var(--destructive) / 0.08) 0%, hsl(var(--destructive) / 0.02) 45%, transparent 68%)' }} />
          {/* Secondary lime orb — lower right */}
          <div className="absolute pointer-events-none" style={{ bottom: '-10%', right: '-8%', width: '60%', height: '65%', background: 'radial-gradient(ellipse 55% 50% at 70% 72%, hsl(var(--primary) / 0.07) 0%, transparent 65%)' }} />
          <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">

            {/* Section header */}
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="max-w-3xl mb-16">
              <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest"
                  style={{ background: 'hsl(var(--destructive) / 0.12)', border: '1px solid hsl(var(--destructive) / 0.35)', color: 'hsl(var(--destructive))' }}>
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'hsl(var(--destructive))' }} />
                  Life-safety critical
                </div>
              </motion.div>
              <motion.h2 variants={fadeUp} className="text-3xl lg:text-4xl font-black mb-4"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                Multi-zone emergency voice. Deterministic. Every time.
              </motion.h2>
              <motion.p variants={fadeUp} className="text-lg leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                When a fire panel triggers, WAVMerlaud does not wait for an operator. The priority engine fires immediately — routing the correct EN54-16 evacuation message to the correct zones, overriding everything else, and logging every action with a timestamp. Here is exactly what happens.
              </motion.p>
            </motion.div>

            {/* Multi-zone scenario simulator */}
            <EmergencyScenario />

            {/* Real-world examples grid */}
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="mt-20">
              <motion.h3 variants={fadeUp} className="text-xl font-black mb-8"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                How it works in real buildings
              </motion.h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
                        <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ),
                    scenario: 'Shopping mall — fire in food court',
                    zones: ['Food court', 'Adjacent retail', 'Car park levels 1–3', 'Service corridors'],
                    silent: ['Anchor stores (remote wing)', 'Office tower (separate fire zone)'],
                    detail: 'WAVMerlaud receives a dry-contact trigger from the fire panel at the food court AHU. Within 3 seconds, EN54-16 evacuation voice is broadcasting across 14 zones. The anchor store wing and office tower remain on background music — they are in a separate fire compartment and their evacuation has not been triggered.',
                  },
                  {
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
                        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ),
                    scenario: 'Airport terminal — security incident',
                    zones: ['Departure gates B1–B12', 'Retail concourse', 'Baggage reclaim'],
                    silent: ['Arrivals hall (separate zone)', 'Staff-only areas (different message)'],
                    detail: 'A security alert triggers a live operator broadcast from the WAVMerlaud control room. The operator selects the affected concourse zones and speaks directly. Staff-only zones receive a separate coded message simultaneously. Arrivals hall continues normal passenger information — it is not in the affected zone group.',
                  },
                  {
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
                        <path d="M2 20h20M4 20V10l8-6 8 6v10M10 20v-5h4v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M9 10h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                      </svg>
                    ),
                    scenario: 'University campus — lockdown protocol',
                    zones: ['All teaching buildings', 'Library', 'Sports centre', 'Halls of residence'],
                    silent: ['External car parks (no speakers)', 'Off-campus facilities'],
                    detail: 'A single operator action from the WAVMerlaud dashboard triggers the campus-wide lockdown announcement across 38 buildings simultaneously. Each building\'s zone controller receives the command independently — if the network path to any building is interrupted, that controller broadcasts from its locally stored message. No building goes silent.',
                  },
                ].map((ex, i) => (
                  <motion.div key={i} variants={fadeUp}
                    className="card-float relative flex flex-col gap-5 p-6 rounded-xl overflow-hidden"
                    style={{
                      background: 'hsl(var(--white) / 0.03)',
                      border: '1px solid hsl(var(--white) / 0.08)',
                      backdropFilter: 'blur(16px)',
                    }}>
                    {/* Top-edge highlight */}
                    <div className="absolute top-0 left-0 right-0 h-px pointer-events-none"
                      style={{ background: 'linear-gradient(90deg, transparent 10%, hsl(var(--destructive) / 0.28) 50%, transparent 90%)' }} />
                    <div className="flex items-start gap-3">
                      <div className="shrink-0 w-9 h-9 rounded-lg flex items-center justify-center"
                        style={{ background: 'hsl(var(--destructive) / 0.1)', border: '1px solid hsl(var(--destructive) / 0.25)', color: 'hsl(var(--destructive))' }}>
                        {ex.icon}
                      </div>
                      <h4 className="text-sm font-black leading-snug pt-1"
                        style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                        {ex.scenario}
                      </h4>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                      {ex.detail}
                    </p>
                    <div className="flex flex-col gap-3 pt-1">
                      <div>
                        <div className="text-xs font-bold uppercase tracking-widest mb-2"
                          style={{ color: 'hsl(var(--destructive))' }}>
                          Zones activated
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {ex.zones.map((z) => (
                            <span key={z} className="text-xs px-2 py-0.5 rounded-full font-medium"
                              style={{ background: 'hsl(var(--destructive) / 0.1)', color: 'hsl(var(--destructive))', border: '1px solid hsl(var(--destructive) / 0.25)' }}>
                              {z}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs font-bold uppercase tracking-widest mb-2"
                          style={{ color: 'hsl(var(--muted-foreground))' }}>
                          Zones unaffected
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {ex.silent.map((z) => (
                            <span key={z} className="text-xs px-2 py-0.5 rounded-full font-medium"
                              style={{ background: 'hsl(var(--muted))', color: 'hsl(var(--muted-foreground))', border: '1px solid hsl(var(--border))' }}>
                              {z}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Priority stack explainer */}
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="mt-16 p-8 rounded-2xl relative overflow-hidden"
              style={{
                background: 'hsl(var(--white) / 0.03)',
                border: '1px solid hsl(var(--primary) / 0.14)',
                backdropFilter: 'blur(20px)',
                boxShadow: 'var(--shadow-card-float)',
              }}>
              {/* Top-edge highlight */}
              <div className="absolute top-0 left-0 right-0 h-px pointer-events-none"
                style={{ background: 'linear-gradient(90deg, transparent 5%, hsl(var(--primary) / 0.30) 50%, transparent 95%)' }} />
              <motion.h3 variants={fadeUp} className="text-lg font-black mb-6"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                The priority stack — how WAVMerlaud decides what plays
              </motion.h3>
              <div className="flex flex-col gap-2">
                {[
                  { level: '1', label: 'EN54-16 emergency voice', note: 'Fire panel trigger or operator-initiated evacuation. Pre-empts everything. Cannot be overridden.', color: 'destructive' },
                  { level: '2', label: 'Live operator broadcast', note: 'Security, operational, or safety announcements from the WAVMerlaud control room.', color: 'accent' },
                  { level: '3', label: 'Automated safety alerts', note: 'Sensor-triggered messages — gas detection, flood, CCTV event, access control breach.', color: 'accent' },
                  { level: '4', label: 'Staff paging', note: 'Zone-level staff calls. Overrides background music, yields to everything above.', color: 'primary' },
                  { level: '5', label: 'Scheduled announcements', note: 'Time-based or event-triggered automated messages. Yields to all live content.', color: 'primary' },
                  { level: '6', label: 'Background music', note: 'Lowest priority. Plays only when no higher-priority content is active.', color: 'muted-foreground' },
                ].map((row) => (
                  <motion.div key={row.level} variants={fadeUp}
                    className="flex items-start gap-4 p-4 rounded-xl"
                    style={{
                      background: 'hsl(var(--white) / 0.03)',
                      border: '1px solid hsl(var(--white) / 0.07)',
                      backdropFilter: 'blur(8px)',
                    }}>
                    <div className="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black"
                      style={{
                        background: row.color === 'destructive' ? 'hsl(var(--destructive) / 0.15)' : row.color === 'accent' ? 'hsl(var(--accent) / 0.15)' : row.color === 'primary' ? 'hsl(var(--primary) / 0.15)' : 'hsl(var(--muted))',
                        color: row.color === 'destructive' ? 'hsl(var(--destructive))' : row.color === 'accent' ? 'hsl(var(--accent))' : row.color === 'primary' ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))',
                        border: `1px solid hsl(var(--${row.color}) / 0.3)`,
                      }}>
                      {row.level}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold mb-0.5" style={{ color: 'hsl(var(--foreground))' }}>
                        {row.label}
                      </div>
                      <div className="text-xs leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                        {row.note}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              <motion.p variants={fadeUp} className="text-xs mt-4 leading-relaxed"
                style={{ color: 'hsl(var(--muted-foreground))' }}>
                Priority routing is deterministic and hardware-enforced — not software-polled. Every override event is timestamped and written to the audit log for EN54-16 compliance documentation.
              </motion.p>
            </motion.div>

          </div>
        </section>

        {/* ── EMERGENCY POWER RESILIENCE ───────────────────────────────────── */}
        <section id="resilience" className="relative py-24 lg:py-32 overflow-hidden cv-auto" style={{ background: 'hsl(var(--surface-l1))' }}>
          {/* Opal-style spotlight — amber orb, offset upper-right */}
          <div className="absolute pointer-events-none" style={{ top: '-15%', right: '-10%', width: '70%', height: '100%', background: 'radial-gradient(ellipse 52% 58% at 70% 30%, hsl(var(--accent) / 0.08) 0%, hsl(var(--accent) / 0.02) 45%, transparent 68%)' }} />
          {/* Secondary lime orb — lower left */}
          <div className="absolute pointer-events-none" style={{ bottom: '-12%', left: '-8%', width: '60%', height: '65%', background: 'radial-gradient(ellipse 55% 52% at 30% 72%, hsl(var(--primary) / 0.07) 0%, transparent 65%)' }} />
          <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">

            {/* Section header */}
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="max-w-3xl mb-16">
              <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest"
                  style={{ background: 'hsl(var(--accent) / 0.12)', border: '1px solid hsl(var(--accent) / 0.35)', color: 'hsl(var(--accent))' }}>
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'hsl(var(--accent))' }} />
                  Regulatory requirement
                </div>
              </motion.div>
              <motion.h2 variants={fadeUp} className="text-3xl lg:text-4xl font-black mb-4"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                {technology.resilience.headline}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-lg leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                {technology.resilience.body}
              </motion.p>
            </motion.div>

            {/* Resilience point cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {technology.resilience.points.map((pt, pi) => {
                const icons = [
                  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true"><path d="M9 4v3m6-3v3M8 5h8a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm2 7h.01M14 12h.01M9.5 15.5h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>,
                  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true"><path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6l1.4 1.4m10 10 1.4 1.4m0-12.8-1.4 1.4m-10 10L5.6 18.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /><circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.6" /></svg>,
                  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true"><path d="M4 5h16v11H4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M8 20h8m-4-4v4M9 8h6M9 11h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>,
                  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true"><path d="M5 12a7 7 0 0 1 14 0M2 12a10 10 0 0 1 20 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /><path d="M12 12v8m0-8 3 3m-3-3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                ];
                return (
                  <motion.div key={pt.id} variants={fadeUp}
                    className="card-float relative flex flex-col gap-4 p-6 lg:p-7 rounded-xl overflow-hidden"
                    style={{
                      background: 'hsl(var(--white) / 0.03)',
                      border: '1px solid hsl(var(--white) / 0.08)',
                      backdropFilter: 'blur(18px)',
                    }}>
                    {/* Top-edge highlight */}
                    <div className="absolute top-0 left-0 right-0 h-px pointer-events-none"
                      style={{ background: 'linear-gradient(90deg, transparent 10%, hsl(var(--accent) / 0.28) 50%, transparent 90%)' }} />
                    <div className="flex items-center gap-3">
                      <div className="shrink-0 w-9 h-9 rounded-lg flex items-center justify-center"
                        style={{ background: 'hsl(var(--accent) / 0.1)', border: '1px solid hsl(var(--accent) / 0.3)', color: 'hsl(var(--accent))' }}>
                        {/* eslint-disable-next-line security/detect-object-injection */}
                        {icons[pi]}
                      </div>
                      <h3 className="text-base font-black leading-snug"
                        style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                        {pt.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                      {pt.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom note */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="card-float relative flex items-start gap-4 p-5 rounded-xl max-w-3xl mx-auto w-full mt-10 overflow-hidden"
              style={{
                background: 'hsl(var(--white) / 0.03)',
                border: '1px solid hsl(var(--accent) / 0.14)',
                backdropFilter: 'blur(16px)',
              }}>
              <div className="absolute top-0 left-0 right-0 h-px pointer-events-none"
                style={{ background: 'linear-gradient(90deg, transparent 10%, hsl(var(--accent) / 0.25) 50%, transparent 90%)' }} />
              <p className="text-xs leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                {technology.resilience.note}
              </p>
            </motion.div>

          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────────────── */}
        <FaqSection />

        {/* ── CTA BAND ─────────────────────────────────────────────────────── */}
        <section className="relative py-24 overflow-hidden" style={{ background: 'hsl(var(--surface-l1))' }}>
          {/* Opal-style centred spotlight — strong lime orb, positioned upper-centre */}
          <div className="absolute inset-0 pointer-events-none" style={{
            background: 'radial-gradient(ellipse 70% 60% at 50% 28%, hsl(var(--primary) / 0.14) 0%, hsl(var(--primary) / 0.05) 45%, transparent 70%)'
          }} />
          {/* Floor glow — amber, bleeds up from below */}
          <div className="absolute pointer-events-none" style={{
            bottom: '-15%', left: '50%', transform: 'translateX(-50%)', width: '70%', height: '55%',
            background: 'radial-gradient(ellipse 65% 55% at 50% 85%, hsl(var(--accent) / 0.08) 0%, transparent 65%)'
          }} />
          <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage: `linear-gradient(hsl(var(--primary) / 0.04) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary) / 0.04) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }} />
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
              <SignalWave color="hsl(var(--primary) / 0.5)" delay={0} amplitude={0.5} />
            </svg>
          </div>
          <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center flex flex-col items-center gap-8">
            <h2 className="text-3xl md:text-4xl font-black"
            style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
              {technology.cta.headline}
            </h2>
            <p className="text-base leading-relaxed max-w-xl"
            style={{ color: 'hsl(var(--muted-foreground))' }}>
              {technology.cta.body}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 text-sm font-bold rounded-lg transition-all duration-200"
              style={{ background: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }}
              onMouseEnter={(e) => {(e.currentTarget as HTMLElement).style.filter = 'brightness(0.88)';}}
              onMouseLeave={(e) => {(e.currentTarget as HTMLElement).style.filter = 'none';}}>
                {technology.cta.primary}
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>);

}