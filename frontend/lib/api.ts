/** Client unique de communication avec l'API Express/MySQL. */
export const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api').replace(/\/$/, '');
export const API_ORIGIN = API_URL.replace(/\/api$/, '');

export type ApiPromotion = {
  id: number; slug: string; name: string; surtitle?: string | null; tagline?: string | null;
  commune?: string | null; address?: string | null; status: 'preparation' | 'travaux' | 'livre';
  building_description?: string | null; delivery_date?: string | null; cover_image?: string | null;
  media?: ApiMedia[]; typologies?: ApiTypology[]; steps?: ApiStep[]; features?: ApiFeature[];
};
export type ApiMedia = { id:number; image_url:string; category:string; alt_text?:string; is_cover?:number; typology_id?:number|null };
export type ApiTypology = { id:number; label:string; surface:number|null; description?:string; highlights?:string[]|string; rooms?:{room_name:string;surface:number|null}[] };
export type ApiStep = { id:number; title:string; description?:string; state:'done'|'current'|'next' };
export type ApiFeature = { id:number; title:string; description?:string };

export function mediaUrl(path?: string | null) {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  return `${API_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;
}

export async function apiRequest<T>(path:string, options:RequestInit = {}, token?:string):Promise<T> {
  const headers = new Headers(options.headers || {});
  if (options.body && !(options.body instanceof FormData) && !headers.has('Content-Type')) headers.set('Content-Type','application/json');
  if (token) headers.set('Authorization',`Bearer ${token}`);
  const response = await fetch(`${API_URL}${path.startsWith('/') ? path : `/${path}`}`, { ...options, headers, cache:'no-store' });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.message || `Erreur API (${response.status})`);
  return payload as T;
}

export async function getPublicPromotions():Promise<ApiPromotion[]> {
  try { const r = await apiRequest<{data:ApiPromotion[]}>('/promotions'); return r.data || []; }
  catch { return []; }
}
export async function getPublicPromotion(slug:string):Promise<ApiPromotion|null> {
  try { const r = await apiRequest<{data:ApiPromotion}>(`/promotions/${encodeURIComponent(slug)}`); return r.data || null; }
  catch { return null; }
}
