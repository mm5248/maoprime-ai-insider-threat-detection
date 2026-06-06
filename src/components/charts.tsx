// Lightweight, dependency-free SVG charts tuned for the SOC palette.
// All charts are responsive (viewBox + preserveAspectRatio) and a11y-labelled.
import { useId } from "react";

type Series = { label: string; data: number[]; color?: string };

const C = {
  primary: "oklch(0.72 0.17 215)",
  success: "oklch(0.74 0.17 155)",
  warning: "oklch(0.80 0.17 80)",
  danger: "oklch(0.64 0.23 25)",
  violet: "oklch(0.66 0.22 300)",
  grid: "oklch(0.30 0.022 250 / 0.4)",
  axis: "oklch(0.70 0.018 250)",
};

export const chartColor = C;

// -------------------- AreaChart --------------------
export function AreaChart({
  series, labels, height = 180, yTicks = 4, ariaLabel,
}: {
  series: Series[];
  labels?: string[];
  height?: number;
  yTicks?: number;
  ariaLabel?: string;
}) {
  const w = 640, padL = 36, padR = 8, padT = 12, padB = 22;
  const innerW = w - padL - padR;
  const innerH = height - padT - padB;
  const all = series.flatMap(s => s.data);
  const max = Math.max(1, ...all) * 1.1;
  const n = Math.max(...series.map(s => s.data.length));
  const stepX = innerW / Math.max(1, n - 1);
  const id = useId().replace(/:/g, "");

  const yLines = Array.from({ length: yTicks + 1 }, (_, i) => i * (max / yTicks));

  return (
    <svg viewBox={`0 0 ${w} ${height}`} className="w-full h-full" role="img" aria-label={ariaLabel ?? "Area chart"}>
      <defs>
        {series.map((s, i) => (
          <linearGradient key={i} id={`g-${id}-${i}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor={s.color ?? C.primary} stopOpacity="0.4" />
            <stop offset="100%" stopColor={s.color ?? C.primary} stopOpacity="0" />
          </linearGradient>
        ))}
      </defs>
      {/* gridlines + y-axis labels */}
      {yLines.map((v, i) => {
        const y = padT + innerH - (v / max) * innerH;
        return (
          <g key={i}>
            <line x1={padL} x2={w - padR} y1={y} y2={y} stroke={C.grid} strokeWidth={1} />
            <text x={padL - 6} y={y + 3} textAnchor="end" fontSize="9" fill={C.axis} className="font-mono">{Math.round(v)}</text>
          </g>
        );
      })}
      {/* series */}
      {series.map((s, idx) => {
        const pts = s.data.map((v, i) => `${padL + i * stepX},${padT + innerH - (v / max) * innerH}`);
        const area = `M ${padL},${padT + innerH} L ${pts.join(" L ")} L ${padL + (s.data.length - 1) * stepX},${padT + innerH} Z`;
        const line = `M ${pts.join(" L ")}`;
        return (
          <g key={idx}>
            <path d={area} fill={`url(#g-${id}-${idx})`} />
            <path d={line} fill="none" stroke={s.color ?? C.primary} strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      })}
      {/* x-axis labels */}
      {labels?.map((l, i) => {
        if (labels.length > 8 && i % Math.ceil(labels.length / 6) !== 0 && i !== labels.length - 1) return null;
        const x = padL + i * stepX;
        return <text key={i} x={x} y={height - 6} textAnchor="middle" fontSize="9" fill={C.axis} className="font-mono">{l}</text>;
      })}
    </svg>
  );
}

// -------------------- DonutMulti --------------------
export function DonutMulti({
  segments, total, centerLabel, centerValue,
}: {
  segments: { label: string; value: number; color: string }[];
  total?: number;
  centerLabel?: string;
  centerValue?: string;
}) {
  const sum = total ?? segments.reduce((a, b) => a + b.value, 0);
  const r = 38, c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div className="relative h-40 w-40">
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" role="img" aria-label="Donut chart">
        <circle cx="50" cy="50" r={r} stroke="oklch(0.28 0.022 250)" strokeWidth="10" fill="none" />
        {segments.map((s, i) => {
          const frac = s.value / sum;
          const dash = frac * c;
          const el = (
            <circle key={i} cx="50" cy="50" r={r} stroke={s.color} strokeWidth="10" fill="none"
              strokeDasharray={`${dash} ${c - dash}`} strokeDashoffset={-offset} strokeLinecap="butt" />
          );
          offset += dash;
          return el;
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-2xl font-bold tabular">{centerValue ?? sum}</div>
        {centerLabel && <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{centerLabel}</div>}
      </div>
    </div>
  );
}

// -------------------- BarStack --------------------
export function BarStack({
  rows, height = 200, ariaLabel,
}: {
  rows: { label: string; segments: { value: number; color: string }[] }[];
  height?: number;
  ariaLabel?: string;
}) {
  const w = 640, padL = 36, padR = 8, padT = 8, padB = 22;
  const innerW = w - padL - padR;
  const innerH = height - padT - padB;
  const totals = rows.map(r => r.segments.reduce((a, b) => a + b.value, 0));
  const max = Math.max(1, ...totals) * 1.1;
  const bw = innerW / rows.length * 0.62;
  const gap = innerW / rows.length;
  return (
    <svg viewBox={`0 0 ${w} ${height}`} className="w-full h-full" role="img" aria-label={ariaLabel ?? "Bar chart"}>
      {[0.25, 0.5, 0.75, 1].map((f, i) => {
        const y = padT + innerH - f * innerH;
        return <line key={i} x1={padL} x2={w - padR} y1={y} y2={y} stroke={C.grid} />;
      })}
      {rows.map((row, i) => {
        const x = padL + i * gap + (gap - bw) / 2;
        let cursor = padT + innerH;
        return (
          <g key={row.label}>
            {row.segments.map((s, j) => {
              const h = (s.value / max) * innerH;
              cursor -= h;
              return <rect key={j} x={x} y={cursor} width={bw} height={h} fill={s.color} rx={2} />;
            })}
            <text x={x + bw / 2} y={height - 6} textAnchor="middle" fontSize="9" fill={C.axis} className="font-mono">{row.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

// -------------------- Heatmap --------------------
export function Heatmap({
  matrix, xLabels, yLabels, ariaLabel,
}: {
  matrix: number[][]; // [y][x]
  xLabels: string[];
  yLabels: string[];
  ariaLabel?: string;
}) {
  const max = Math.max(1, ...matrix.flat());
  const cell = 100 / xLabels.length;
  const cellY = 100 / yLabels.length;
  return (
    <div className="flex gap-2 text-[10px] text-muted-foreground font-mono">
      <div className="flex flex-col justify-around pt-1 pb-5">
        {yLabels.map(l => <span key={l} className="leading-tight">{l}</span>)}
      </div>
      <div className="flex-1">
        <svg viewBox="0 0 100 100" className="w-full h-40" preserveAspectRatio="none" role="img" aria-label={ariaLabel ?? "Heatmap"}>
          {matrix.map((row, y) =>
            row.map((v, x) => {
              const a = v / max;
              return (
                <rect key={`${x}-${y}`} x={x * cell} y={y * cellY} width={cell - 0.4} height={cellY - 0.4}
                  fill={a === 0 ? "oklch(0.25 0.02 250)" : `color-mix(in oklab, ${C.danger} ${a * 90 + 10}%, ${C.primary})`}
                  opacity={0.25 + a * 0.75} rx="0.5" />
              );
            })
          )}
        </svg>
        <div className="flex justify-between mt-1">
          {xLabels.map((l, i) =>
            (i % Math.ceil(xLabels.length / 6) === 0 || i === xLabels.length - 1)
              ? <span key={l}>{l}</span> : <span key={l + i} />
          )}
        </div>
      </div>
    </div>
  );
}

// -------------------- Gauge --------------------
export function Gauge({ value, label }: { value: number; label?: string }) {
  // value 0..1
  const r = 40;
  const c = Math.PI * r; // half circle
  const dash = Math.min(1, Math.max(0, value)) * c;
  return (
    <div className="relative w-full max-w-[180px] mx-auto">
      <svg viewBox="0 0 100 56" className="w-full" role="img" aria-label={`${label ?? "Gauge"} ${(value * 100).toFixed(0)}%`}>
        <path d={`M 10 50 A ${r} ${r} 0 0 1 90 50`} stroke="oklch(0.28 0.022 250)" strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d={`M 10 50 A ${r} ${r} 0 0 1 90 50`}
          stroke={value > 0.66 ? C.success : value > 0.33 ? C.warning : C.danger}
          strokeWidth="8" fill="none" strokeLinecap="round"
          strokeDasharray={`${dash} ${c - dash}`} />
      </svg>
      <div className="absolute inset-x-0 bottom-0 text-center">
        <div className="text-2xl font-bold tabular leading-none">{Math.round(value * 100)}%</div>
        {label && <div className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1">{label}</div>}
      </div>
    </div>
  );
}

// -------------------- LegendDot --------------------
export function LegendDot({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
      <span className="h-2 w-2 rounded-full" style={{ background: color }} />
      {children}
    </span>
  );
}
