import { STATUTS, type Statut } from "@/lib/promotions";

export default function StatusBadge({ statut }: { statut: Statut }) {
  const s = STATUTS[statut];
  return (
    <span className={`badge badge--${statut}`}>
      <i />
      {s.label}
    </span>
  );
}