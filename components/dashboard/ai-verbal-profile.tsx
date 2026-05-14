"use client";

import { getDashboardData } from "@/lib/mock-data";

const dimensions = [
  { key: "vocabulary" as const, label: "Vocabulary" },
  { key: "readingSpeed" as const, label: "Reading\nSpeed" },
  { key: "inference" as const, label: "Inference" },
  { key: "sentenceStructure" as const, label: "Sentence\nStructure" },
  { key: "criticalReasoning" as const, label: "Critical\nReasoning" },
];

function RadarChart({ size = 200 }: { size?: number }) {
  const { aiProfile } = getDashboardData();
  const cx = size / 2;
  const cy = size / 2;
  const maxRadius = size * 0.34;
  const angleStep = (2 * Math.PI) / dimensions.length;
  const startAngle = -Math.PI / 2;
  const rings = [0.33, 0.66, 1.0];

  const dataPoints = dimensions.map((dim, i) => {
    const angle = startAngle + i * angleStep;
    const value = aiProfile[dim.key] / 100;
    const r = value * maxRadius;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
      labelX: cx + (maxRadius + 22) * Math.cos(angle),
      labelY: cy + (maxRadius + 22) * Math.sin(angle),
      label: dim.label,
      value: aiProfile[dim.key],
    };
  });

  const polygonPoints = dataPoints.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[200px] mx-auto">
      {/* Grid rings */}
      {rings.map((ring) => {
        const pts = dimensions.map((_, i) => {
          const angle = startAngle + i * angleStep;
          const r = ring * maxRadius;
          return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
        }).join(" ");
        return <polygon key={ring} points={pts} fill="none" stroke="var(--rule-light)" strokeWidth="0.75" />;
      })}

      {/* Axis lines */}
      {dimensions.map((_, i) => {
        const angle = startAngle + i * angleStep;
        return (
          <line key={i} x1={cx} y1={cy}
            x2={cx + maxRadius * Math.cos(angle)}
            y2={cy + maxRadius * Math.sin(angle)}
            stroke="var(--rule-light)" strokeWidth="0.75" />
        );
      })}

      {/* Data shape */}
      <polygon points={polygonPoints}
        fill="var(--terra-light)" stroke="var(--terra)" strokeWidth="1.5" />

      {/* Data dots */}
      {dataPoints.map((point, i) => (
        <circle key={i} cx={point.x} cy={point.y} r="2.5"
          fill="var(--terra)" />
      ))}

      {/* Labels */}
      {dataPoints.map((point, i) => (
        <text key={i} x={point.labelX} y={point.labelY}
          textAnchor="middle" dominantBaseline="middle"
          fill="var(--ink-faint)" fontSize="7.5" fontWeight="400">
          {point.label.split("\n").map((line, li) => (
            <tspan key={li} x={point.labelX} dy={li === 0 ? 0 : "1.1em"}>
              {line}
            </tspan>
          ))}
        </text>
      ))}
    </svg>
  );
}

export function AIVerbalProfile() {
  const { aiProfile } = getDashboardData();

  const scores = Object.values(aiProfile);
  const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  const strongest = dimensions.reduce((max, dim) =>
    aiProfile[dim.key] > aiProfile[max.key] ? dim : max, dimensions[0]);
  const weakest = dimensions.reduce((min, dim) =>
    aiProfile[dim.key] < aiProfile[min.key] ? dim : min, dimensions[0]);

  return (
    <section className="animate-editorial-in" style={{ animationDelay: "0.25s" }}>
      <div className="flex items-baseline gap-3 mb-5">
        <h2 className="font-serif text-xl font-medium text-ink">Verbal Profile</h2>
        <span className="text-[10px] text-ink-faint uppercase tracking-wider">AI Analysis</span>
      </div>

      <RadarChart />

      <div className="mt-6 space-y-3">
        <div className="flex items-baseline justify-between py-2 border-b border-rule-light">
          <span className="text-xs text-ink-light uppercase tracking-wider">Overall</span>
          <span className="font-serif text-base font-medium text-ink">{avg}/100</span>
        </div>
        <div className="flex items-baseline justify-between py-2 border-b border-rule-light">
          <span className="text-xs text-ink-light uppercase tracking-wider">Strongest</span>
          <span className="text-sm text-ink">{strongest.label.replace("\n", " ")}</span>
        </div>
        <div className="flex items-baseline justify-between py-2 border-b border-rule-light">
          <span className="text-xs text-ink-light uppercase tracking-wider">Focus Area</span>
          <span className="text-sm text-terra">{weakest.label.replace("\n", " ")}</span>
        </div>
      </div>

      <p className="text-xs text-ink-faint mt-5 leading-relaxed italic">
        Your sentence structure skills are notably strong. Consider dedicating more time to
        reading speed exercises to achieve a more balanced verbal profile.
      </p>
    </section>
  );
}
