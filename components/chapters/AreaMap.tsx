"use client";

import { forwardRef } from "react";
import { area } from "@/lib/story";

type Props = { active: string | null; onPick: (id: string) => void };

const xs = [0, 60, 140, 220, 300, 380, 460, 540, 600];
const ys = [0, 120, 210, 300, 390, 470, 600];
const EXPRESSWAY = "M0 560 L600 40";

const inPark = (x: number, y: number) => area.parks.some((p) => x < p.x + p.w && x + 80 > p.x && y < p.y + p.h && y + 90 > p.y);

const blocks = xs.slice(0, -1).flatMap((x, i) =>
  ys.slice(0, -1).map((y, j) => ({ x: x + 7, y: y + 7, w: xs[i + 1] - x - 14, h: ys[j + 1] - y - 14 })),
).filter((b) => !inPark(b.x, b.y));

export const AreaMap = forwardRef<SVGSVGElement, Props>(function AreaMap({ active, onPick }, ref) {
  return (
    <svg ref={ref} viewBox="0 0 600 600" role="img" aria-label={`Illustrative map: the home and ${area.places.length} nearby places`} className="h-auto w-full rounded-base border border-rule">
      {blocks.map((b) => (
        <rect key={`${b.x}-${b.y}`} x={b.x} y={b.y} width={b.w} height={b.h} rx="3" fill="var(--color-stone)" opacity="0.07" />
      ))}
      {area.parks.map((p, i) => (
        <rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} rx="6" fill="var(--color-stone)" opacity="0.2" />
      ))}
      {area.lanes.map((d) => <path key={d} d={d} stroke="var(--line)" strokeWidth="1" fill="none" />)}
      {area.roads.filter((d) => d !== EXPRESSWAY).map((d) => <path key={d} d={d} stroke="var(--muted)" strokeOpacity="0.35" strokeWidth="3" fill="none" />)}
      <path id="expressway" d={EXPRESSWAY} stroke="var(--muted)" strokeOpacity="0.5" strokeWidth="9" fill="none" />
      <text fontSize="11" letterSpacing="3" fill="var(--muted)" fontFamily="var(--font-mono)" dy="-10">
        <textPath href="#expressway" startOffset="62%">EXPRESSWAY</textPath>
      </text>

      {[110, 220].map((r) => (
        <circle key={r} cx={area.home.x} cy={area.home.y} r={r} fill="none" stroke="var(--color-amber)" strokeOpacity="0.25" strokeDasharray="2 6" />
      ))}

      {area.places.map((p) => (
        <path
          key={p.id}
          data-route={p.id}
          d={p.route}
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset="0"
          fill="none"
          strokeLinejoin="round"
          strokeLinecap="round"
          stroke={active === p.id ? "var(--color-amber)" : "var(--fg)"}
          strokeWidth={active === p.id ? 5 : 2.5}
          opacity={active && active !== p.id ? 0.35 : 1}
          className="transition-[stroke,stroke-width,opacity] duration-300"
        />
      ))}

      {area.places.map((p, i) => {
        const left = p.x > 450;
        return (
          <g key={p.id} data-pin={p.id} className="cursor-pointer" style={{ transformOrigin: `${p.x}px ${p.y}px`, transformBox: "view-box" }} onClick={() => onPick(p.id)}>
            <circle cx={p.x} cy={p.y} r="17" fill="var(--bg)" stroke={active === p.id ? "var(--color-amber)" : "var(--fg)"} strokeWidth="2" />
            <text x={p.x} y={p.y + 6} textAnchor="middle" fontSize="17" fill="var(--fg)" fontFamily="var(--font-mono)">{i + 1}</text>
            <text
              x={left ? p.x - 28 : p.x + 28}
              y={p.y + 5}
              textAnchor={left ? "end" : "start"}
              fontSize="13"
              letterSpacing="1.5"
              fill={active === p.id ? "var(--color-amber)" : "var(--fg)"}
              stroke="var(--bg)"
              strokeWidth="5"
              paintOrder="stroke"
              fontFamily="var(--font-mono)"
            >
              {p.kind.toUpperCase()}
            </text>
          </g>
        );
      })}

      <g data-home>
        <rect x={area.home.x - 14} y={area.home.y - 14} width="28" height="28" rx="2" fill="var(--color-amber)" stroke="var(--color-ink)" strokeWidth="2" />
        <text x={area.home.x} y={area.home.y + 38} textAnchor="middle" fontSize="13" letterSpacing="3" fill="var(--color-amber)" stroke="var(--bg)" strokeWidth="5" paintOrder="stroke" fontFamily="var(--font-mono)">AMBREL</text>
      </g>

      <g aria-hidden="true" transform="translate(562 38)">
        <path d="M0 -16 L6 4 L0 0 L-6 4 Z" fill="var(--fg)" />
        <text y="20" textAnchor="middle" fontSize="11" fill="var(--muted)" fontFamily="var(--font-mono)">N</text>
      </g>
    </svg>
  );
});
