import type { Etape } from "@/lib/promotions";

export default function Timeline({
  etapes,
  compact = false,
}: {
  etapes: Etape[];
  compact?: boolean;
}) {
  return (
    <ol
      className={`timeline ${compact ? "timeline--compact" : ""}`}
      aria-label="Avancement du projet"
    >
      {etapes.map((e, i) => (
        <li key={e.t} className={`timeline__step timeline__step--${e.state}`}>
          <span className="timeline__dot" aria-hidden="true">
            {e.state === "done" ? "✓" : i + 1}
          </span>
          <div className="timeline__txt">
            <strong>{e.t}</strong>
            {!compact && <span>{e.d}</span>}
          </div>
        </li>
      ))}
    </ol>
  );
}