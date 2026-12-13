import Zoomable from "@/components/Lightbox";

export type Img = { src: string; w: number; h: number };
export type TypoData = {
  surface?: string;
  pieces: string[][];
  texte: string;
  points: string[];
};

export default function Typologie({
  id,
  label,
  eyebrow = "Typologie",
  data,
  plan,
  planAlt,
  vue3d,
  vueAlt,
  note,
}: {
  id: string;
  label: string;
  eyebrow?: string;
  data: TypoData;
  plan: Img;
  planAlt: string;
  vue3d: Img;
  vueAlt: string;
  note?: string;
}) {
  return (
    <article className="typo" id={id}>
      <div className="typo__info">
        <p className="eyebrow">{eyebrow}</p>
        <h3>Logement {label}</h3>

        {data.surface && (
          <div className="typo__surface">
            <span>{data.surface}</span> m² habitables
          </div>
        )}

        <table className="table">
          <thead>
            <tr>
              <th>Pièce</th>
              <th>m²</th>
            </tr>
          </thead>
          <tbody>
            {data.pieces.map(([p, s]) => (
              <tr key={p}>
                <td>{p}</td>
                <td>{s}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="muted">{data.texte}</p>

        <ul className="ticks">
          {data.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>

        <figure className="typo__3d">
          <Zoomable
            src={vue3d.src}
            alt={vueAlt}
            w={vue3d.w}
            h={vue3d.h}
            sizes="(max-width: 900px) 90vw, 380px"
          />
          <figcaption>Vue 3D du {label} meublé</figcaption>
        </figure>
      </div>

      <div className="typo__plan">
        <Zoomable
          src={plan.src}
          alt={planAlt}
          w={plan.w}
          h={plan.h}
          sizes="(max-width: 900px) 90vw, 460px"
        />
        <p className="note">
          {note ?? "Plan non contractuel — cliquez pour agrandir"}
        </p>
      </div>
    </article>
  );
}