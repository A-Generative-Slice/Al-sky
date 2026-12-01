import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import {
  WORLD_CORRIDOR_COUNTRIES,
  WORLD_GRATICULE_PATH,
  WORLD_LAND_PATH,
} from '../data/worldMapData';

interface CorridorDestination {
  id: string;
  label: string;
  countryMatch: string;
  region: 'GCC' | 'Europe' | 'Asia';
  x: number;
  y: number;
  lx: number;
  ly: number;
  anchor: 'start' | 'middle' | 'end';
  corridorNote: string;
}

const ORIGIN = { x: 642.1, y: 190.7, lx: 662, ly: 185, label: 'Chennai, India' };

const DESTINATIONS: CorridorDestination[] = [
  {
    id: 'Europe',
    label: 'Europe',
    countryMatch: 'Europe',
    region: 'Europe',
    x: 479.3,
    y: 88.4,
    lx: 468,
    ly: 68,
    anchor: 'end',
    corridorNote: 'Engineering, manufacturing & skilled trades',
  },
  {
    id: 'Kuwait',
    label: 'Kuwait',
    countryMatch: 'Kuwait',
    region: 'GCC',
    x: 563.7,
    y: 145.9,
    lx: 534,
    ly: 114,
    anchor: 'end',
    corridorNote: 'Oil & gas, MEP supervision & facility operations',
  },
  {
    id: 'Bahrain',
    label: 'Bahrain',
    countryMatch: 'Bahrain',
    region: 'GCC',
    x: 570.4,
    y: 155.0,
    lx: 568,
    ly: 98,
    anchor: 'middle',
    corridorNote: 'Hospitality, banking support & civil MEP',
  },
  {
    id: 'Qatar',
    label: 'Qatar',
    countryMatch: 'Qatar',
    region: 'GCC',
    x: 572.7,
    y: 157.2,
    lx: 608,
    ly: 114,
    anchor: 'start',
    corridorNote: 'Infrastructure, HVAC & energy maintenance',
  },
  {
    id: 'Saudi Arabia',
    label: 'Saudi Arabia',
    countryMatch: 'Saudi Arabia',
    region: 'GCC',
    x: 558.0,
    y: 160.7,
    lx: 522,
    ly: 174,
    anchor: 'end',
    corridorNote: 'Industrial construction, petrochemical & logistics',
  },
  {
    id: 'UAE',
    label: 'UAE',
    countryMatch: 'UAE',
    region: 'GCC',
    x: 579.8,
    y: 160.2,
    lx: 622,
    ly: 138,
    anchor: 'start',
    corridorNote: 'MEP engineering, hospitality, retail & freight',
  },
  {
    id: 'Oman',
    label: 'Oman',
    countryMatch: 'Oman',
    region: 'GCC',
    x: 587.3,
    y: 167.6,
    lx: 574,
    ly: 202,
    anchor: 'end',
    corridorNote: 'Civil works, plant technicians & maritime cargo',
  },
  {
    id: 'Maldives',
    label: 'Maldives',
    countryMatch: 'Maldives',
    region: 'Asia',
    x: 627.2,
    y: 215.2,
    lx: 614,
    ly: 238,
    anchor: 'end',
    corridorNote: 'Resorts, culinary specialists & hospitality care',
  },
  {
    id: 'Malaysia',
    label: 'Malaysia',
    countryMatch: 'Malaysia',
    region: 'Asia',
    x: 694.6,
    y: 215.6,
    lx: 708,
    ly: 220,
    anchor: 'start',
    corridorNote: 'Manufacturing assembly, F&B & general trades',
  },
];

function regionColor(region: CorridorDestination['region']): string {
  if (region === 'GCC') return '#3B82F6';
  if (region === 'Europe') return '#38BDF8';
  return '#34D399';
}

function buildArcPath(ox: number, oy: number, dx: number, dy: number): string {
  const cx = (ox + dx) / 2;
  const dist = Math.hypot(dx - ox, dy - oy);
  const lift = Math.max(18, Math.min(68, dist * 0.32));
  const cy = Math.min(oy, dy) - lift;
  return `M ${ox} ${oy} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${dx} ${dy}`;
}

const AnimatedRouteArc: React.FC<{
  path: string;
  color: string;
  delay: number;
  started: boolean;
  isHighlighted: boolean;
  isDimmed: boolean;
}> = ({ path, color, delay, started, isHighlighted, isDimmed }) => {
  const pathRef = useRef<SVGPathElement>(null);
  const [len, setLen] = useState(220);

  useEffect(() => {
    if (pathRef.current) {
      setLen(Math.ceil(pathRef.current.getTotalLength()));
    }
  }, [path]);

  return (
    <motion.path
      ref={pathRef}
      d={path}
      fill="none"
      stroke={isHighlighted ? color : 'rgba(226, 232, 240, 0.55)'}
      strokeWidth={isHighlighted ? 2.2 : 1.25}
      strokeLinecap="round"
      strokeDasharray={`${len}`}
      initial={{ strokeDashoffset: len, opacity: 0 }}
      animate={
        started
          ? {
              strokeDashoffset: 0,
              opacity: isDimmed ? 0.2 : isHighlighted ? 1 : 0.72,
            }
          : {}
      }
      transition={{
        strokeDashoffset: { duration: 1.2, ease: [0.16, 1, 0.3, 1], delay },
        opacity: { duration: 0.25 },
      }}
    />
  );
};

export const RecruitmentRouteMap: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [activeId, setActiveId] = useState<string | null>(null);

  const activeDest = useMemo(
    () => DESTINATIONS.find((d) => d.id === activeId) ?? null,
    [activeId]
  );

  return (
    <section
      ref={ref}
      aria-label="Global recruitment corridors map"
      className="bg-[#0D1B2E] border-b border-[#1D6CF2]/20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-9 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Left Narrative + Corridor Counters */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 space-y-3"
          >
            <p className="text-xs font-semibold text-sky-400 uppercase tracking-widest">
              Global Reach
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-white leading-tight text-balance">
              Direct recruitment corridors — India to 9 global markets
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-[44ch]">
              Mobilizing skilled Indian professionals from Chennai &amp; Trichy to GCC, Europe, and
              Southeast Asia through established, compliant pathways.
            </p>

            {/* Corridor stats */}
            <div className="grid grid-cols-3 gap-4 pt-2 border-t border-white/10">
              {[
                { n: '6', l: 'GCC States' },
                { n: '1', l: 'European Zone' },
                { n: '2', l: 'Asian Markets' },
              ].map((s) => (
                <div key={s.l} className="space-y-0.5 pt-2">
                  <div className="font-editorial text-2xl font-medium text-white tabular-nums">
                    {s.n}
                  </div>
                  <div className="text-xs text-slate-400">{s.l}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right World Vector Illustration + Interactive Corridor Bar */}
          <div className="lg:col-span-8 space-y-3">
            <div className="relative rounded-2xl bg-[#091526]/85 border border-white/10 p-2 sm:p-4 overflow-hidden">
              {/* Subtle radial glow behind India/GCC corridor */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_62%_48%,rgba(29,108,242,0.16),transparent_58%)]"
              />

              <svg
                viewBox="0 0 960 390"
                className="relative w-full h-auto block"
                role="img"
                aria-label="World map showing recruitment corridors radiating from Chennai, India to GCC nations, Europe, Malaysia, and Maldives"
              >
                {/* World Graticule Grid */}
                <path
                  d={WORLD_GRATICULE_PATH}
                  fill="none"
                  stroke="rgba(148, 163, 184, 0.08)"
                  strokeWidth="0.6"
                />

                {/* Full World Landmass Vector Silhouette */}
                <path
                  d={WORLD_LAND_PATH}
                  fill="#152A47"
                  stroke="#274775"
                  strokeWidth="0.65"
                  strokeLinejoin="round"
                />

                {/* Highlighted Origin + Target Corridor Countries */}
                {WORLD_CORRIDOR_COUNTRIES.map((country) => {
                  const isOrigin = country.group === 'India';
                  const isSelected = activeId === country.group;
                  const matchingDest = DESTINATIONS.find((d) => d.countryMatch === country.group);
                  const fillColor = isOrigin
                    ? '#1D4ED8'
                    : isSelected && matchingDest
                    ? regionColor(matchingDest.region)
                    : '#1F4173';
                  const strokeColor = isOrigin
                    ? '#60A5FA'
                    : isSelected
                    ? '#FFFFFF'
                    : '#3B6CB7';

                  return (
                    <path
                      key={country.id}
                      d={country.d}
                      fill={fillColor}
                      fillOpacity={isOrigin ? 0.85 : isSelected ? 0.9 : 0.72}
                      stroke={strokeColor}
                      strokeWidth={isSelected ? 1.1 : 0.75}
                      className="transition-colors duration-200"
                    />
                  );
                })}

                {/* Animated Corridor Flight Arcs */}
                {DESTINATIONS.map((dest, i) => {
                  const isHighlighted = activeId === dest.id;
                  const isDimmed = activeId !== null && activeId !== dest.id;
                  return (
                    <AnimatedRouteArc
                      key={dest.id}
                      path={buildArcPath(ORIGIN.x, ORIGIN.y, dest.x, dest.y)}
                      color={regionColor(dest.region)}
                      delay={0.2 + i * 0.08}
                      started={inView}
                      isHighlighted={isHighlighted}
                      isDimmed={isDimmed}
                    />
                  );
                })}

                {/* Destination Markers + Leader Labels (desktop/tablet crisp labels) */}
                {DESTINATIONS.map((dest, i) => {
                  const color = regionColor(dest.region);
                  const isSelected = activeId === dest.id;
                  const isDimmed = activeId !== null && !isSelected;

                  return (
                    <g
                      key={dest.id}
                      className="cursor-pointer"
                      onMouseEnter={() => setActiveId(dest.id)}
                      onMouseLeave={() => setActiveId(null)}
                      onClick={() => setActiveId(isSelected ? null : dest.id)}
                    >
                      {/* Outer Pulse Ring */}
                      <motion.circle
                        cx={dest.x}
                        cy={dest.y}
                        r={isSelected ? 10 : 7}
                        fill="none"
                        stroke={color}
                        strokeWidth={isSelected ? 1.5 : 1}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={
                          inView
                            ? { opacity: [0, 0.75, 0], scale: [0.6, 2, 2.5] }
                            : {}
                        }
                        transition={{
                          duration: 2.2,
                          ease: 'easeOut',
                          delay: 1.1 + i * 0.12,
                          repeat: Infinity,
                          repeatDelay: 2.2,
                        }}
                      />

                      {/* Core Dot */}
                      <motion.circle
                        cx={dest.x}
                        cy={dest.y}
                        r={isSelected ? 5 : 3.5}
                        fill={color}
                        stroke="#FFFFFF"
                        strokeWidth={isSelected ? 1.2 : 0.7}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={inView ? { opacity: isDimmed ? 0.35 : 1, scale: 1 } : {}}
                        transition={{ duration: 0.3, delay: 0.9 + i * 0.08 }}
                      />

                      {/* Crisp Leader Line + Text Label on sm+ viewports */}
                      <g
                        className="hidden sm:block"
                        opacity={isDimmed ? 0.32 : 1}
                      >
                        <line
                          x1={dest.x}
                          y1={dest.y}
                          x2={dest.lx}
                          y2={dest.ly}
                          stroke={isSelected ? '#FFFFFF' : 'rgba(203, 213, 225, 0.45)'}
                          strokeWidth={isSelected ? 1 : 0.7}
                        />
                        <text
                          x={
                            dest.anchor === 'start'
                              ? dest.lx + 3
                              : dest.anchor === 'end'
                              ? dest.lx - 3
                              : dest.lx
                          }
                          y={dest.ly + 3}
                          fontSize={isSelected ? '11.5' : '10'}
                          fontWeight={isSelected ? '600' : '500'}
                          fill={isSelected ? '#FFFFFF' : 'rgba(241, 245, 249, 0.88)'}
                          textAnchor={dest.anchor}
                          style={{ paintOrder: 'stroke', stroke: '#091526', strokeWidth: '3px' }}
                        >
                          {dest.label}
                        </text>
                      </g>
                    </g>
                  );
                })}

                {/* Origin Node — Chennai, India */}
                <motion.g
                  initial={{ opacity: 0, scale: 0 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.15 }}
                >
                  <circle cx={ORIGIN.x} cy={ORIGIN.y} r={8} fill="#1D6CF2" fillOpacity="0.35" />
                  <circle
                    cx={ORIGIN.x}
                    cy={ORIGIN.y}
                    r={4.5}
                    fill="#FFFFFF"
                    stroke="#1D6CF2"
                    strokeWidth="2"
                  />
                  <line
                    x1={ORIGIN.x + 5}
                    y1={ORIGIN.y - 2}
                    x2={ORIGIN.lx - 3}
                    y2={ORIGIN.ly - 2}
                    stroke="#93C5FD"
                    strokeWidth="0.9"
                    className="hidden sm:block"
                  />
                  <text
                    x={ORIGIN.lx}
                    y={ORIGIN.ly}
                    fontSize="11.5"
                    fontWeight="600"
                    fill="#FFFFFF"
                    textAnchor="start"
                    style={{ paintOrder: 'stroke', stroke: '#091526', strokeWidth: '3.5px' }}
                  >
                    {ORIGIN.label}
                  </text>
                </motion.g>
              </svg>

              {/* Selected/Hovered Corridor Readout Bar */}
              <div className="mt-2 pt-2.5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
                <div className="text-xs text-slate-300 min-h-[18px]">
                  {activeDest ? (
                    <span>
                      <span className="font-semibold text-white">Chennai → {activeDest.label}</span>
                      <span className="mx-2 text-slate-500">·</span>
                      <span>{activeDest.corridorNote}</span>
                    </span>
                  ) : (
                    <span>Select or hover any market below to inspect its deployment corridor.</span>
                  )}
                </div>

                {/* Legend */}
                <div className="flex flex-wrap gap-3.5 shrink-0">
                  {[
                    { color: '#3B82F6', label: 'GCC' },
                    { color: '#38BDF8', label: 'Europe' },
                    { color: '#34D399', label: 'Asia' },
                  ].map((l) => (
                    <div key={l.label} className="flex items-center gap-1.5">
                      <span
                        className="inline-block w-2 h-2 rounded-full"
                        style={{ background: l.color }}
                      />
                      <span className="text-xs text-slate-300">{l.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Market Chips — crisp & touch-friendly on Mobile, Tablet & Desktop */}
            <div className="flex flex-wrap gap-1.5">
              {DESTINATIONS.map((dest) => {
                const selected = activeId === dest.id;
                const dotColor = regionColor(dest.region);
                return (
                  <button
                    key={dest.id}
                    type="button"
                    onMouseEnter={() => setActiveId(dest.id)}
                    onMouseLeave={() => setActiveId(null)}
                    onClick={() => setActiveId(selected ? null : dest.id)}
                    aria-pressed={selected}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-white text-[#0D1B2E] border-white font-semibold'
                        : 'bg-[#091526]/70 text-slate-200 border-white/12 hover:border-white/30 hover:bg-white/10'
                    }`}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: dotColor }}
                      aria-hidden="true"
                    />
                    <span>{dest.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
