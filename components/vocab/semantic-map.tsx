"use client";

import { useMemo, useState, useId } from "react";
import type { VocabWord, SemanticRelation } from "@/lib/vocab/types";
import { cn } from "@/lib/utils";

type RelationKind = SemanticRelation["relation"];

const RING: Record<RelationKind, { r: number; start: number; spread: number }> = {
  synonym: { r: 72, start: -40, spread: 280 },
  antonym: { r: 118, start: 200, spread: 280 },
  related: { r: 164, start: 40, spread: 280 },
};

function polar(cx: number, cy: number, radius: number, angleDeg: number) {
  const a = (angleDeg * Math.PI) / 180;
  return { x: cx + radius * Math.cos(a), y: cy + radius * Math.sin(a) };
}

function relationHue(relation: RelationKind): string {
  if (relation === "synonym") return "oklch(0.42 0.04 50)";
  if (relation === "antonym") return "oklch(0.5 0.1 45)";
  return "oklch(0.38 0.03 250)";
}

export function SemanticMap({ word }: { word: VocabWord }) {
  const uid = useId();
  const [hovered, setHovered] = useState<string | null>(null);
  const [focusContrast, setFocusContrast] = useState(false);

  const contrastTargets = useMemo(
    () => new Set(word.contrastEdges.map((e) => e.target.toLowerCase())),
    [word.contrastEdges]
  );

  const byRelation = useMemo(() => {
    const synonyms = word.semanticCluster.filter((r) => r.relation === "synonym");
    const antonyms = word.semanticCluster.filter((r) => r.relation === "antonym");
    const related = word.semanticCluster.filter((r) => r.relation === "related");
    return { synonyms, antonyms, related };
  }, [word.semanticCluster]);

  const placed = useMemo(() => {
    const out: { rel: SemanticRelation; x: number; y: number; ring: RelationKind; angle: number }[] = [];
    const cx = 200;
    const cy = 200;
    (["synonym", "antonym", "related"] as const).forEach((kind) => {
      const list =
        kind === "synonym" ? byRelation.synonyms : kind === "antonym" ? byRelation.antonyms : byRelation.related;
      const { r, start, spread } = RING[kind];
      const n = Math.max(list.length, 1);
      list.forEach((rel, i) => {
        const t = n === 1 ? 0.5 : i / (n - 1);
        const angle = start + t * spread;
        const p = polar(cx, cy, r, angle);
        out.push({ rel, x: p.x, y: p.y, ring: kind, angle });
      });
    });
    return { cx, cy, nodes: out };
  }, [byRelation]);

  const hoveredRelation = hovered ? word.semanticCluster.find((r) => r.word === hovered) : null;
  const hoveredContrast =
    hovered && focusContrast ? word.contrastEdges.find((e) => e.target === hovered) : undefined;

  const center = { x: placed.cx, y: placed.cy };

  return (
    <section className="mb-10">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
        <div className="flex items-baseline gap-3">
          <h3 className="text-[10px] font-medium text-ink-faint uppercase tracking-[0.15em]">
            Constellation of sense
          </h3>
          <span className="text-[10px] text-terra/90 uppercase tracking-wider">{word.semanticCategory}</span>
        </div>
        {word.contrastEdges.length > 0 && (
          <button
            type="button"
            onClick={() => setFocusContrast((v) => !v)}
            className={cn(
              "text-[9px] uppercase tracking-[0.2em] transition-colors duration-[420ms] ease-out",
              focusContrast ? "text-ink" : "text-ink-faint hover:text-ink-light"
            )}
          >
            {focusContrast ? "Contrasts emphasized" : "Trace contrasts"}
          </button>
        )}
      </div>

      <div
        className="relative rounded-sm border border-rule-light/80 bg-paper/40 overflow-hidden"
        onMouseLeave={() => setHovered(null)}
      >
        <div className="absolute inset-0 pointer-events-none opacity-[0.35] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-paper-warm via-transparent to-transparent" />

        <svg
          viewBox="0 0 400 400"
          className="w-full h-auto max-h-[min(420px,70vw)] block select-none touch-manipulation"
          role="img"
          aria-label={`Semantic map for ${word.word}`}
        >
          <defs>
            <filter id={`${uid}-glow`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* faint orbit guides */}
          {(["synonym", "antonym", "related"] as const).map((kind) => (
            <circle
              key={kind}
              cx={center.x}
              cy={center.y}
              r={RING[kind].r}
              fill="none"
              stroke="var(--rule-light)"
              strokeWidth={0.6}
              strokeDasharray="2 6"
              opacity={0.55}
            />
          ))}

          {/* edges center → satellite */}
          {placed.nodes.map(({ rel, x, y, ring }) => {
            const isHi =
              hovered === rel.word || (focusContrast && contrastTargets.has(rel.word.toLowerCase()));
            const stroke = relationHue(ring);
            return (
              <line
                key={`${rel.word}-${ring}`}
                x1={center.x}
                y1={center.y}
                x2={x}
                y2={y}
                stroke={stroke}
                strokeWidth={isHi ? 1.25 : 0.45}
                opacity={hovered && hovered !== rel.word && !isHi ? 0.12 : isHi ? 0.55 : 0.28}
                strokeLinecap="round"
                className="transition-[stroke-width,opacity] duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
            );
          })}

          {/* neighborhood tint */}
          <circle
            cx={center.x}
            cy={center.y}
            r={46}
            fill="oklch(0.96 0.012 75 / 0.5)"
            stroke="var(--rule)"
            strokeWidth={0.75}
            className={cn(
              "transition-[r,opacity] duration-[640ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
              hovered ? "opacity-100" : "opacity-[0.82]"
            )}
          />

          {/* center node */}
          <g style={{ transformOrigin: `${center.x}px ${center.y}px` }}>
            <circle cx={center.x} cy={center.y} r={36} fill="var(--paper)" stroke="var(--ink)" strokeWidth={0.9} />
            <text
              x={center.x}
              y={center.y - 4}
              textAnchor="middle"
              fill="var(--ink)"
              fontSize={15}
              fontFamily="var(--font-serif)"
            >
              {word.word}
            </text>
            <text
              x={center.x}
              y={center.y + 12}
              textAnchor="middle"
              fill="var(--ink-faint)"
              fontSize={6}
              letterSpacing="0.18em"
              fontFamily="var(--font-sans, system-ui)"
            >
              {word.lexicalDifficulty}
            </text>
          </g>

          {/* satellites */}
          {placed.nodes.map(({ rel, x, y, ring }) => {
            const active = hovered === rel.word;
            const contrast = focusContrast && contrastTargets.has(rel.word.toLowerCase());
            return (
              <g
                key={`node-${rel.word}-${ring}`}
                transform={`translate(${x}, ${y})`}
                onMouseEnter={() => setHovered(rel.word)}
                className="cursor-default"
              >
                <circle
                  r={active ? 20 : 16}
                  fill={active ? "var(--terra-light)" : contrast ? "oklch(0.94 0.04 50)" : "var(--paper-warm)"}
                  stroke={relationHue(ring)}
                  strokeWidth={contrast && focusContrast ? 1.1 : 0.55}
                  className="transition-[r,fill,stroke-width] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                  filter={active ? `url(#${uid}-glow)` : undefined}
                />
                <text
                  y={4}
                  textAnchor="middle"
                  fill="var(--ink)"
                  fontSize={11}
                  fontStyle="italic"
                  fontFamily="var(--font-serif)"
                >
                  {rel.word}
                </text>
              </g>
            );
          })}
        </svg>

        {/* annotation rail */}
        <div
          className={cn(
            "border-t border-rule-light/90 px-5 py-4 min-h-[4.75rem] transition-[opacity,min-height] duration-[480ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
            hoveredRelation?.nuance || hoveredContrast ? "opacity-100" : "opacity-[0.42]"
          )}
        >
          {hoveredContrast && focusContrast ? (
            <div className="space-y-2">
              <p className="text-[10px] text-ink-faint uppercase tracking-[0.16em]">Where paths divide</p>
              <p className="text-xs text-ink-light leading-[1.55] font-serif italic">
                {hoveredContrast.semanticOverlap}
                {hoveredContrast.semanticOverlap.trim().endsWith(".") ? "" : "."}{" "}
                {hoveredContrast.tonalDistinction}
              </p>
              <p className="text-[11px] text-ink-faint leading-[1.55]">
                <span className="text-ink-light/80 not-italic">Scene — </span>
                {hoveredContrast.contextualDifference}{" "}
                <span className="text-ink-light/80 not-italic">Weight — </span>
                {hoveredContrast.intensityDifference}
              </p>
            </div>
          ) : hoveredRelation?.nuance ? (
            <p className="text-xs text-ink-light leading-[1.55] font-serif italic pl-3 border-l-[2.5px] border-terra/18">
              {hoveredRelation.nuance}
            </p>
          ) : (
            <p className="text-[11px] text-ink-faint leading-[1.55] max-w-md">
              Drift toward a satellite; its thread to the headword brightens, and the margin fills with shade of
              meaning. Idle lines stay whisper-thin.
            </p>
          )}
        </div>
      </div>

      {/* density key */}
      <div className="flex flex-wrap gap-4 mt-3 text-[9px] text-ink-faint uppercase tracking-[0.16em]">
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-px bg-ink/40" /> syn
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-px bg-terra/50" /> ant
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-px bg-ink-light/50" /> rel
        </span>
      </div>
    </section>
  );
}
