import { createClient, type SupabaseClient, type User } from "@supabase/supabase-js";
import type { ServiceId } from "@/data/business";
import type { ClientReviewItem } from "@/i18n/types";

const SUPABASE_URL = import.meta.env.PUBLIC_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.PUBLIC_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(
  SUPABASE_URL &&
    SUPABASE_ANON_KEY &&
    SUPABASE_URL.startsWith("http") &&
    !SUPABASE_URL.includes("YOUR_PROJECT_ID")
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!)
  : null;

export interface ReviewRecord {
  id: string;
  author_name: string;
  role: string;
  town: string;
  service_tag: string;
  rating: number;
  quote: string;
  highlight?: string | null;
  source: "google" | "web";
  status: "pending" | "approved" | "rejected";
  created_at: string;
}

export interface GalleryPhotoRecord {
  id: string;
  title: string;
  service_id: ServiceId;
  town: string;
  image_url: string;
  storage_path?: string | null;
  width?: number | null;
  height?: number | null;
  original_kb?: number | null;
  webp_kb?: number | null;
  published: boolean;
  created_at: string;
}

const LS_REVIEWS_KEY = "ownet_reviews_store_v3";
const LS_PHOTOS_KEY = "ownet_gallery_photos_v1";
const STORAGE_BUCKET = "ownet-photos";

const DEFAULT_GALLERY_PHOTOS: GalleryPhotoRecord[] = [
  {
    id: "seed-photo-1",
    title: "Salón y cristales frente al mar sin salitre",
    service_id: "cristales",
    town: "L'Escala",
    image_url: "/images/ba-coastal-after.jpg",
    width: 1408,
    height: 768,
    original_kb: 667,
    webp_kb: 142,
    published: true,
    created_at: "2026-12-01T10:00:00.000Z",
  },
  {
    id: "seed-photo-2",
    title: "Cocina lista para estrenar tras reforma",
    service_id: "fin-de-obra",
    town: "Sant Martí d'Empúries",
    image_url: "/images/ba-obra-after.jpg",
    width: 1408,
    height: 768,
    original_kb: 681,
    webp_kb: 158,
    published: true,
    created_at: "2026-12-05T11:30:00.000Z",
  },
  {
    id: "seed-photo-3",
    title: "Apartamento turístico listo para entradas 17:00h",
    service_id: "turisticos",
    town: "L'Escala",
    image_url: "/images/ba-turistico-after.jpg",
    width: 1408,
    height: 768,
    original_kb: 569,
    webp_kb: 124,
    published: true,
    created_at: "2026-12-10T15:00:00.000Z",
  },
];

function safeReadLocal<T>(key: string): T[] | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : null;
  } catch {
    return null;
  }
}

function safeWriteLocal<T>(key: string, data: T[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // ignore quota errors
  }
}

function seedToRecords(seed: readonly ClientReviewItem[]): ReviewRecord[] {
  return seed.map((item, idx) => ({
    id: item.id ?? `seed-google-${idx + 1}`,
    author_name: item.name,
    role: item.role,
    town: item.town,
    service_tag: item.serviceTag,
    rating: item.rating ?? 5,
    quote: item.quote,
    highlight: item.highlight,
    source: item.source ?? "google",
    status: "approved",
    created_at: new Date(Date.now() - idx * 86400_000).toISOString(),
  }));
}

export function reviewRecordToClientItem(record: ReviewRecord): ClientReviewItem {
  return {
    id: record.id,
    name: record.author_name,
    handle: record.source === "google" ? "Google Maps" : "Cliente web",
    role: record.role || (record.source === "google" ? "Reseña en Google" : "Cliente"),
    town: record.town,
    serviceTag: record.service_tag,
    date: `${record.source === "google" ? "Google" : "Web"} · ${record.rating}.0`,
    quote: record.quote,
    highlight:
      record.highlight ||
      (record.source === "google" ? "Reseña real en Google" : "Opinión verificada"),
    verifiedLabel:
      record.source === "google" ? "Reseña verificada de Google" : "Cliente verificado",
    rating: record.rating,
    source: record.source,
  };
}

function getLocalReviews(fallbackSeed: readonly ClientReviewItem[]): ReviewRecord[] {
  const existing = safeReadLocal<ReviewRecord>(LS_REVIEWS_KEY);
  if (existing) return existing;
  const seeded = seedToRecords(fallbackSeed);
  safeWriteLocal(LS_REVIEWS_KEY, seeded);
  return seeded;
}

function getLocalPhotos(): GalleryPhotoRecord[] {
  const existing = safeReadLocal<GalleryPhotoRecord>(LS_PHOTOS_KEY);
  if (existing) return existing;
  safeWriteLocal(LS_PHOTOS_KEY, DEFAULT_GALLERY_PHOTOS);
  return DEFAULT_GALLERY_PHOTOS;
}

// ============================================================================
// AUTH (Supabase Auth when configured)
// ============================================================================
export async function getAdminUser(): Promise<User | null> {
  if (!supabase) return null;
  const { data } = await supabase.auth.getUser();
  return data.user ?? null;
}

export async function adminSignIn(
  email: string,
  password: string
): Promise<{ user: User | null; error: string | null }> {
  if (!supabase) {
    return { user: null, error: "Supabase no está configurado todavía." };
  }
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) return { user: null, error: error.message };
  return { user: data.user, error: null };
}

export async function adminSignOut(): Promise<void> {
  if (!supabase) return;
  await supabase.auth.signOut();
}

// ============================================================================
// REVIEWS API
// ============================================================================
export async function fetchApprovedReviews(
  fallbackSeed: readonly ClientReviewItem[]
): Promise<ClientReviewItem[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("reviews")
        .select("*")
        .eq("status", "approved")
        .order("created_at", { ascending: false });

      if (!error && Array.isArray(data) && data.length > 0) {
        return (data as ReviewRecord[]).map(reviewRecordToClientItem);
      }
    } catch {
      // fall through to real Google seed
    }
    return [...fallbackSeed];
  }

  return getLocalReviews(fallbackSeed)
    .filter((r) => r.status === "approved")
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .map(reviewRecordToClientItem);
}

export async function submitClientReview(input: {
  author_name: string;
  town: string;
  service_tag: string;
  rating: number;
  quote: string;
}): Promise<{ ok: boolean; error?: string }> {
  const payload = {
    author_name: input.author_name.trim(),
    role: "Cliente web",
    town: input.town.trim() || "L'Escala",
    service_tag: input.service_tag.trim(),
    rating: Math.min(5, Math.max(1, Math.round(input.rating))),
    quote: input.quote.trim(),
    highlight: null,
    source: "web" as const,
    status: "pending" as const,
  };

  if (supabase) {
    const { error } = await supabase.from("reviews").insert(payload);
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  const current = safeReadLocal<ReviewRecord>(LS_REVIEWS_KEY) ?? [];
  const next: ReviewRecord[] = [
    {
      ...payload,
      id: `web-${Date.now()}`,
      created_at: new Date().toISOString(),
    },
    ...current,
  ];
  safeWriteLocal(LS_REVIEWS_KEY, next);
  return { ok: true };
}

export async function adminFetchAllReviews(
  fallbackSeed: readonly ClientReviewItem[]
): Promise<ReviewRecord[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []) as ReviewRecord[];
  }
  return getLocalReviews(fallbackSeed).sort((a, b) =>
    b.created_at.localeCompare(a.created_at)
  );
}

export async function adminAddGoogleReview(input: {
  author_name: string;
  town: string;
  service_tag: string;
  rating: number;
  quote: string;
  highlight?: string;
}): Promise<ReviewRecord> {
  const payload = {
    author_name: input.author_name.trim(),
    role: "Reseña en Google",
    town: input.town.trim() || "L'Escala",
    service_tag: input.service_tag.trim(),
    rating: Math.min(5, Math.max(1, Math.round(input.rating))),
    quote: input.quote.trim(),
    highlight: input.highlight?.trim() || "Reseña real en Google",
    source: "google" as const,
    status: "approved" as const,
  };

  if (supabase) {
    const { data, error } = await supabase
      .from("reviews")
      .insert(payload)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as ReviewRecord;
  }

  const created: ReviewRecord = {
    ...payload,
    id: `google-${Date.now()}`,
    created_at: new Date().toISOString(),
  };
  const current = safeReadLocal<ReviewRecord>(LS_REVIEWS_KEY) ?? [];
  safeWriteLocal(LS_REVIEWS_KEY, [created, ...current]);
  return created;
}

export async function adminSetReviewStatus(
  id: string,
  status: "pending" | "approved" | "rejected"
): Promise<void> {
  if (supabase) {
    const { error } = await supabase
      .from("reviews")
      .update({ status })
      .eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }

  const current = safeReadLocal<ReviewRecord>(LS_REVIEWS_KEY) ?? [];
  safeWriteLocal(
    LS_REVIEWS_KEY,
    current.map((r) => (r.id === id ? { ...r, status } : r))
  );
}

export async function adminUpdateReview(input: {
  id: string;
  author_name: string;
  town: string;
  service_tag: string;
  rating: number;
  quote: string;
  highlight?: string | null;
}): Promise<ReviewRecord> {
  const updates = {
    author_name: input.author_name.trim(),
    town: input.town.trim() || "L'Escala",
    service_tag: input.service_tag.trim(),
    rating: Math.min(5, Math.max(1, Math.round(input.rating))),
    quote: input.quote.trim(),
    highlight: input.highlight?.trim() || null,
  };

  if (supabase) {
    const { data, error } = await supabase
      .from("reviews")
      .update(updates)
      .eq("id", input.id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as ReviewRecord;
  }

  const current = safeReadLocal<ReviewRecord>(LS_REVIEWS_KEY) ?? [];
  let updatedRecord: ReviewRecord | null = null;
  const next = current.map((r) => {
    if (r.id !== input.id) return r;
    updatedRecord = { ...r, ...updates };
    return updatedRecord;
  });
  safeWriteLocal(LS_REVIEWS_KEY, next);
  if (!updatedRecord) throw new Error("Reseña no encontrada.");
  return updatedRecord;
}

export async function adminDeleteReview(id: string): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from("reviews").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }

  const current = safeReadLocal<ReviewRecord>(LS_REVIEWS_KEY) ?? [];
  safeWriteLocal(
    LS_REVIEWS_KEY,
    current.filter((r) => r.id !== id)
  );
}

// ============================================================================
// GALLERY PHOTOS API (WebP Uploads)
// ============================================================================
export async function fetchPublishedPhotos(): Promise<GalleryPhotoRecord[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("gallery_photos")
        .select("*")
        .eq("published", true)
        .order("created_at", { ascending: false });
      if (!error && data) return data as GalleryPhotoRecord[];
    } catch {
      // fall back to default gallery
    }
    return DEFAULT_GALLERY_PHOTOS;
  }

  return getLocalPhotos().filter((p) => p.published);
}

export async function adminFetchAllPhotos(): Promise<GalleryPhotoRecord[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from("gallery_photos")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []) as GalleryPhotoRecord[];
  }

  return getLocalPhotos().sort((a, b) =>
    b.created_at.localeCompare(a.created_at)
  );
}

export async function adminUploadPhotoWebP(input: {
  compressedFile: File;
  dataUrl: string;
  title: string;
  serviceId: ServiceId;
  town: string;
  width: number;
  height: number;
  originalKb: number;
  webpKb: number;
}): Promise<GalleryPhotoRecord> {
  if (supabase) {
    const path = `${Date.now()}-${input.compressedFile.name}`;
    const { error: uploadError } = await supabase.storage
      .from(STORAGE_BUCKET)
      .upload(path, input.compressedFile, {
        contentType: "image/webp",
        cacheControl: "31536000",
        upsert: false,
      });

    if (uploadError) throw new Error(uploadError.message);

    const { data: urlData } = supabase.storage
      .from(STORAGE_BUCKET)
      .getPublicUrl(path);

    const { data, error: insertError } = await supabase
      .from("gallery_photos")
      .insert({
        title: input.title.trim(),
        service_id: input.serviceId,
        town: input.town,
        image_url: urlData.publicUrl,
        storage_path: path,
        width: input.width,
        height: input.height,
        original_kb: input.originalKb,
        webp_kb: input.webpKb,
        published: true,
      })
      .select()
      .single();

    if (insertError) throw new Error(insertError.message);
    return data as GalleryPhotoRecord;
  }

  const created: GalleryPhotoRecord = {
    id: `photo-${Date.now()}`,
    title: input.title.trim() || "Trabajo realizado por Ownet",
    service_id: input.serviceId,
    town: input.town,
    image_url: input.dataUrl,
    storage_path: null,
    width: input.width,
    height: input.height,
    original_kb: input.originalKb,
    webp_kb: input.webpKb,
    published: true,
    created_at: new Date().toISOString(),
  };

  const current = getLocalPhotos();
  safeWriteLocal(LS_PHOTOS_KEY, [created, ...current]);
  return created;
}

export async function adminTogglePhotoPublished(
  id: string,
  published: boolean
): Promise<void> {
  if (supabase) {
    const { error } = await supabase
      .from("gallery_photos")
      .update({ published })
      .eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }

  const current = getLocalPhotos();
  safeWriteLocal(
    LS_PHOTOS_KEY,
    current.map((p) => (p.id === id ? { ...p, published } : p))
  );
}

export async function adminUpdatePhoto(input: {
  id: string;
  title: string;
  serviceId: ServiceId;
  town: string;
  previousStoragePath?: string | null;
  replacement?: {
    compressedFile: File;
    dataUrl: string;
    width: number;
    height: number;
    originalKb: number;
    webpKb: number;
  };
}): Promise<GalleryPhotoRecord> {
  if (supabase) {
    const payload: Record<string, unknown> = {
      title: input.title.trim(),
      service_id: input.serviceId,
      town: input.town,
    };

    if (input.replacement) {
      const nextPath = `${Date.now()}-${input.replacement.compressedFile.name}`;
      const { error: uploadError } = await supabase.storage
        .from(STORAGE_BUCKET)
        .upload(nextPath, input.replacement.compressedFile, {
          contentType: "image/webp",
          cacheControl: "31536000",
          upsert: false,
        });
      if (uploadError) throw new Error(uploadError.message);

      const { data: urlData } = supabase.storage
        .from(STORAGE_BUCKET)
        .getPublicUrl(nextPath);

      payload.image_url = urlData.publicUrl;
      payload.storage_path = nextPath;
      payload.width = input.replacement.width;
      payload.height = input.replacement.height;
      payload.original_kb = input.replacement.originalKb;
      payload.webp_kb = input.replacement.webpKb;
    }

    const { data, error } = await supabase
      .from("gallery_photos")
      .update(payload)
      .eq("id", input.id)
      .select()
      .single();
    if (error) throw new Error(error.message);

    if (input.replacement && input.previousStoragePath) {
      await supabase.storage
        .from(STORAGE_BUCKET)
        .remove([input.previousStoragePath]);
    }

    return data as GalleryPhotoRecord;
  }

  const current = getLocalPhotos();
  let updatedRecord: GalleryPhotoRecord | null = null;
  const next = current.map((p) => {
    if (p.id !== input.id) return p;
    updatedRecord = {
      ...p,
      title: input.title.trim() || p.title,
      service_id: input.serviceId,
      town: input.town,
      ...(input.replacement
        ? {
            image_url: input.replacement.dataUrl,
            width: input.replacement.width,
            height: input.replacement.height,
            original_kb: input.replacement.originalKb,
            webp_kb: input.replacement.webpKb,
          }
        : {}),
    };
    return updatedRecord;
  });
  safeWriteLocal(LS_PHOTOS_KEY, next);
  if (!updatedRecord) throw new Error("Foto no encontrada.");
  return updatedRecord;
}

export async function adminDeletePhoto(
  id: string,
  storagePath?: string | null
): Promise<void> {
  if (supabase) {
    if (storagePath) {
      await supabase.storage.from(STORAGE_BUCKET).remove([storagePath]);
    }
    const { error } = await supabase.from("gallery_photos").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }

  const current = getLocalPhotos();
  safeWriteLocal(
    LS_PHOTOS_KEY,
    current.filter((p) => p.id !== id)
  );
}
