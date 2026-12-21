import { useEffect, useRef, useState } from "react";
import {
  Check,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  ImagePlus,
  Lock,
  LogOut,
  MessageSquare,
  Pencil,
  Plus,
  Sparkles,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { COVERAGE_ZONES, type ServiceId } from "@/data/business";
import {
  adminAddGoogleReview,
  adminDeletePhoto,
  adminDeleteReview,
  adminFetchAllPhotos,
  adminFetchAllReviews,
  adminSetReviewStatus,
  adminSignIn,
  adminSignOut,
  adminTogglePhotoPublished,
  adminUpdatePhoto,
  adminUpdateReview,
  adminUploadPhotoWebP,
  getAdminUser,
  isSupabaseConfigured,
  type GalleryPhotoRecord,
  type ReviewRecord,
} from "@/lib/supabase";
import {
  compressImageToWebP,
  type WebPCompressionResult,
} from "@/lib/webp-compressor";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";

interface PendingUploadItem {
  id: string;
  originalName: string;
  sourceFile: File;
  result: WebPCompressionResult;
  title: string;
  serviceId: ServiceId;
  town: string;
  uploading?: boolean;
}

const BRAND_SVG_ASSETS = [
  {
    name: "Solo logo (Forest)",
    desc: "Isotipo verde oscuro #163300 + trébol blanco",
    file: "/brand/ownet-solo-logo.svg",
    darkBg: false,
  },
  {
    name: "Solo logo (todo blanco)",
    desc: "Isotipo blanco puro para fondos oscuros",
    file: "/brand/ownet-solo-logo-oscuro.svg",
    darkBg: true,
  },
  {
    name: "Vertical con nombre",
    desc: "Isotipo arriba + OWNET abajo (#163300)",
    file: "/brand/ownet-vertical.svg",
    darkBg: false,
  },
  {
    name: "Vertical todo blanco",
    desc: "Lockup vertical blanco para fondos oscuros",
    file: "/brand/ownet-vertical-oscuro.svg",
    darkBg: true,
  },
  {
    name: "Horizontal con nombre",
    desc: "Ideal para cabeceras, presupuestos y PDF",
    file: "/brand/ownet-horizontal.svg",
    darkBg: false,
  },
  {
    name: "Horizontal todo blanco",
    desc: "Logo principal de la barra de navegación",
    file: "/brand/ownet-horizontal-oscuro.svg",
    darkBg: true,
  },
  {
    name: "Redes sociales (Forest)",
    desc: "1080×1080 fondo #163300 + logo blanco",
    file: "/brand/ownet-redes-sociales-forest.svg",
    darkBg: true,
  },
  {
    name: "Redes sociales (Blanco)",
    desc: "1080×1080 fondo blanco + logo #163300",
    file: "/brand/ownet-redes-sociales-blanco.svg",
    darkBg: false,
  },
  {
    name: "Favicon Web",
    desc: "64×64 para pestañas del navegador",
    file: "/favicon.svg",
    darkBg: false,
  },
] as const;

export function AdminDashboard({ dict }: { dict: Dictionary }) {
  const [tab, setTab] = useState<"photos" | "reviews" | "brand">("photos");
  const [authReady, setAuthReady] = useState(false);
  const [authedEmail, setAuthedEmail] = useState<string | null>(null);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginLoading, setLoginLoading] = useState(false);

  // Photos + WebP Compressor State
  const [quality, setQuality] = useState(82);
  const [maxDimension, setMaxDimension] = useState(1600);
  const [pendingItems, setPendingItems] = useState<PendingUploadItem[]>([]);
  const [compressing, setCompressing] = useState(false);
  const [photos, setPhotos] = useState<GalleryPhotoRecord[]>([]);
  const [photoMessage, setPhotoMessage] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Photo Edit & Delete Confirm State
  const [editingPhotoId, setEditingPhotoId] = useState<string | null>(null);
  const [editPhotoTitle, setEditPhotoTitle] = useState("");
  const [editPhotoService, setEditPhotoService] = useState<ServiceId>("turisticos");
  const [editPhotoTown, setEditPhotoTown] = useState("L'Escala");
  const [editPhotoReplacement, setEditPhotoReplacement] =
    useState<WebPCompressionResult | null>(null);
  const [editPhotoSaving, setEditPhotoSaving] = useState(false);
  const [confirmDeletePhotoId, setConfirmDeletePhotoId] = useState<string | null>(null);

  // Reviews Moderation State
  const [reviews, setReviews] = useState<ReviewRecord[]>([]);
  const [reviewFilter, setReviewFilter] = useState<
    "all" | "pending" | "approved" | "rejected"
  >("all");
  const [showGoogleForm, setShowGoogleForm] = useState(false);
  const [gName, setGName] = useState("");
  const [gTown, setGTown] = useState("L'Escala");
  const [gService, setGService] = useState(
    dict.servicesSection.items[0]?.title ?? ""
  );
  const [gRating, setGRating] = useState(5);
  const [gQuote, setGQuote] = useState("");
  const [gHighlight, setGHighlight] = useState("");
  const [reviewMessage, setReviewMessage] = useState<string | null>(null);

  // Review Edit & Delete Confirm State
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [editRevName, setEditRevName] = useState("");
  const [editRevTown, setEditRevTown] = useState("L'Escala");
  const [editRevService, setEditRevService] = useState(
    dict.servicesSection.items[0]?.title ?? ""
  );
  const [editRevRating, setEditRevRating] = useState(5);
  const [editRevHighlight, setEditRevHighlight] = useState("");
  const [editRevQuote, setEditRevQuote] = useState("");
  const [editRevSaving, setEditRevSaving] = useState(false);
  const [confirmDeleteReviewId, setConfirmDeleteReviewId] = useState<string | null>(null);

  const loadData = async () => {
    try {
      const [pRows, rRows] = await Promise.all([
        adminFetchAllPhotos(),
        adminFetchAllReviews(dict.reviewsSection.items),
      ]);
      setPhotos(pRows);
      setReviews(rRows);
    } catch (err) {
      setPhotoMessage(
        err instanceof Error ? err.message : "Error cargando datos."
      );
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const t = params.get("tab");
      const h = window.location.hash.replace("#", "");
      if (t === "reviews" || h === "resenas" || h === "comentarios") {
        setTab("reviews");
      } else if (t === "brand" || h === "logos" || h === "marca") {
        setTab("brand");
      } else if (t === "photos" || h === "fotos") {
        setTab("photos");
      }
    }

    let active = true;
    (async () => {
      if (isSupabaseConfigured) {
        const user = await getAdminUser();
        if (!active) return;
        setAuthedEmail(user?.email ?? null);
        setAuthReady(true);
        if (user) await loadData();
      } else {
        setAuthedEmail("Modo local");
        setAuthReady(true);
        await loadData();
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError(null);
    const { user, error } = await adminSignIn(loginEmail, loginPassword);
    setLoginLoading(false);
    if (error || !user) {
      setLoginError(error || "Credenciales incorrectas.");
      return;
    }
    setAuthedEmail(user.email ?? "admin");
    await loadData();
  };

  const handleLogout = async () => {
    await adminSignOut();
    setAuthedEmail(null);
    setPhotos([]);
    setReviews([]);
  };

  const processFiles = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList).filter((f) =>
      f.type.startsWith("image/")
    );
    if (files.length === 0) return;

    setCompressing(true);
    setPhotoMessage(null);

    try {
      const converted: PendingUploadItem[] = [];
      for (const file of files) {
        const result = await compressImageToWebP(file, {
          maxDimension,
          quality: quality / 100,
        });
        const cleanTitle = file.name
          .replace(/\.[^.]+$/, "")
          .replace(/[-_]+/g, " ")
          .replace(/\s+/g, " ")
          .trim();

        converted.push({
          id: `pending-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          originalName: file.name,
          sourceFile: file,
          result,
          title:
            cleanTitle.charAt(0).toUpperCase() + cleanTitle.slice(1) ||
            "Limpieza realizada por Ownet",
          serviceId: "turisticos",
          town: "L'Escala",
        });
      }
      setPendingItems((prev) => [...converted, ...prev]);
    } catch (err) {
      setPhotoMessage(
        err instanceof Error
          ? err.message
          : "Error al comprimir la imagen a WebP."
      );
    } finally {
      setCompressing(false);
    }
  };

  const recompressItem = async (
    itemId: string,
    nextQuality: number,
    nextMax: number
  ) => {
    const target = pendingItems.find((i) => i.id === itemId);
    if (!target) return;
    const result = await compressImageToWebP(target.sourceFile, {
      maxDimension: nextMax,
      quality: nextQuality / 100,
    });
    setPendingItems((prev) =>
      prev.map((i) => (i.id === itemId ? { ...i, result } : i))
    );
  };

  const handlePublishItem = async (item: PendingUploadItem) => {
    setPendingItems((prev) =>
      prev.map((i) => (i.id === item.id ? { ...i, uploading: true } : i))
    );
    setPhotoMessage(null);

    try {
      const saved = await adminUploadPhotoWebP({
        compressedFile: item.result.file,
        dataUrl: item.result.dataUrl,
        title: item.title,
        serviceId: item.serviceId,
        town: item.town,
        width: item.result.width,
        height: item.result.height,
        originalKb: item.result.originalKb,
        webpKb: item.result.webpKb,
      });

      setPhotos((prev) => [saved, ...prev]);
      setPendingItems((prev) => prev.filter((i) => i.id !== item.id));
      setPhotoMessage(
        `Foto "${saved.title}" optimizada a WebP (${saved.webp_kb} KB) y publicada correctamente.`
      );
    } catch (err) {
      setPendingItems((prev) =>
        prev.map((i) => (i.id === item.id ? { ...i, uploading: false } : i))
      );
      setPhotoMessage(
        err instanceof Error ? err.message : "Error al subir la foto."
      );
    }
  };

  const handleDownloadWebP = (item: PendingUploadItem) => {
    const url = URL.createObjectURL(item.result.blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = item.result.file.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleTogglePublished = async (photo: GalleryPhotoRecord) => {
    try {
      const nextState = !photo.published;
      await adminTogglePhotoPublished(photo.id, nextState);
      setPhotos((prev) =>
        prev.map((p) => (p.id === photo.id ? { ...p, published: nextState } : p))
      );
      setPhotoMessage(
        nextState
          ? `Foto "${photo.title}" visible en la galería pública.`
          : `Foto "${photo.title}" ocultada de la galería pública.`
      );
    } catch (err) {
      setPhotoMessage(
        err instanceof Error ? err.message : "Error al actualizar la visibilidad."
      );
    }
  };

  const startEditPhoto = (photo: GalleryPhotoRecord) => {
    setEditingPhotoId(photo.id);
    setEditPhotoTitle(photo.title);
    setEditPhotoService(photo.service_id);
    setEditPhotoTown(photo.town);
    setEditPhotoReplacement(null);
    setConfirmDeletePhotoId(null);
    setPhotoMessage(null);
  };

  const cancelEditPhoto = () => {
    setEditingPhotoId(null);
    setEditPhotoReplacement(null);
  };

  const handleEditPhotoFileChange = async (file?: File) => {
    if (!file || !file.type.startsWith("image/")) return;
    try {
      const compressed = await compressImageToWebP(file, {
        maxDimension,
        quality: quality / 100,
      });
      setEditPhotoReplacement(compressed);
    } catch (err) {
      setPhotoMessage(
        err instanceof Error
          ? err.message
          : "No se pudo convertir la nueva imagen a WebP."
      );
    }
  };

  const handleSavePhotoEdit = async (photo: GalleryPhotoRecord) => {
    if (!editPhotoTitle.trim()) return;
    setEditPhotoSaving(true);
    setPhotoMessage(null);
    try {
      const updated = await adminUpdatePhoto({
        id: photo.id,
        title: editPhotoTitle,
        serviceId: editPhotoService,
        town: editPhotoTown,
        previousStoragePath: photo.storage_path,
        replacement: editPhotoReplacement
          ? {
              compressedFile: editPhotoReplacement.file,
              dataUrl: editPhotoReplacement.dataUrl,
              width: editPhotoReplacement.width,
              height: editPhotoReplacement.height,
              originalKb: editPhotoReplacement.originalKb,
              webpKb: editPhotoReplacement.webpKb,
            }
          : undefined,
      });
      setPhotos((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      setEditingPhotoId(null);
      setEditPhotoReplacement(null);
      setPhotoMessage(`Foto "${updated.title}" actualizada correctamente.`);
    } catch (err) {
      setPhotoMessage(
        err instanceof Error ? err.message : "Error al guardar los cambios de la foto."
      );
    } finally {
      setEditPhotoSaving(false);
    }
  };

  const handleDeletePhoto = async (photo: GalleryPhotoRecord) => {
    try {
      await adminDeletePhoto(photo.id, photo.storage_path);
      setPhotos((prev) => prev.filter((p) => p.id !== photo.id));
      setConfirmDeletePhotoId(null);
      if (editingPhotoId === photo.id) cancelEditPhoto();
      setPhotoMessage(`Foto "${photo.title}" eliminada definitivamente.`);
    } catch (err) {
      setPhotoMessage(
        err instanceof Error ? err.message : "Error al eliminar la foto."
      );
    }
  };

  const handleSetReviewStatus = async (
    id: string,
    status: "pending" | "approved" | "rejected"
  ) => {
    try {
      await adminSetReviewStatus(id, status);
      setReviews((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status } : r))
      );
      setReviewMessage(
        status === "approved"
          ? "Reseña aprobada y publicada en la web."
          : status === "rejected"
            ? "Reseña ocultada de la web pública."
            : "Reseña marcada como pendiente."
      );
    } catch (err) {
      setReviewMessage(
        err instanceof Error ? err.message : "Error al actualizar la reseña."
      );
    }
  };

  const startEditReview = (rev: ReviewRecord) => {
    setEditingReviewId(rev.id);
    setEditRevName(rev.author_name);
    setEditRevTown(rev.town);
    setEditRevService(rev.service_tag);
    setEditRevRating(rev.rating);
    setEditRevHighlight(rev.highlight ?? "");
    setEditRevQuote(rev.quote);
    setConfirmDeleteReviewId(null);
    setReviewMessage(null);
  };

  const handleSaveReviewEdit = async (id: string) => {
    if (!editRevName.trim() || !editRevQuote.trim()) return;
    setEditRevSaving(true);
    setReviewMessage(null);
    try {
      const updated = await adminUpdateReview({
        id,
        author_name: editRevName,
        town: editRevTown,
        service_tag: editRevService,
        rating: editRevRating,
        highlight: editRevHighlight,
        quote: editRevQuote,
      });
      setReviews((prev) => prev.map((r) => (r.id === id ? updated : r)));
      setEditingReviewId(null);
      setReviewMessage(`Reseña de "${updated.author_name}" actualizada.`);
    } catch (err) {
      setReviewMessage(
        err instanceof Error ? err.message : "Error al guardar la reseña."
      );
    } finally {
      setEditRevSaving(false);
    }
  };

  const handleDeleteReview = async (id: string) => {
    try {
      await adminDeleteReview(id);
      setReviews((prev) => prev.filter((r) => r.id !== id));
      setConfirmDeleteReviewId(null);
      if (editingReviewId === id) setEditingReviewId(null);
      setReviewMessage("Reseña eliminada definitivamente.");
    } catch (err) {
      setReviewMessage(
        err instanceof Error ? err.message : "Error al eliminar la reseña."
      );
    }
  };

  const handleAddGoogleReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gName.trim() || !gQuote.trim()) return;
    try {
      const created = await adminAddGoogleReview({
        author_name: gName,
        town: gTown,
        service_tag: gService,
        rating: gRating,
        quote: gQuote,
        highlight: gHighlight,
      });
      setReviews((prev) => [created, ...prev]);
      setGName("");
      setGQuote("");
      setGHighlight("");
      setGRating(5);
      setShowGoogleForm(false);
      setReviewMessage("Reseña real de Google añadida y publicada.");
    } catch (err) {
      setReviewMessage(
        err instanceof Error ? err.message : "Error al añadir la reseña."
      );
    }
  };

  const pendingCount = reviews.filter((r) => r.status === "pending").length;
  const approvedCount = reviews.filter((r) => r.status === "approved").length;
  const rejectedCount = reviews.filter((r) => r.status === "rejected").length;

  const filteredReviews = reviews.filter((r) =>
    reviewFilter === "all" ? true : r.status === reviewFilter
  );

  if (!authReady) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center text-sm font-semibold text-muted">
        Cargando panel de administración...
      </div>
    );
  }

  // Supabase Auth Gate (active once env vars are provided)
  if (isSupabaseConfigured && !authedEmail) {
    return (
      <section className="mx-auto max-w-md px-4 py-16 sm:py-24">
        <div className="ownet-card rounded-[28px] bg-surface p-7">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-wise-forest text-wise-bright">
              <Lock className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h1 className="font-display text-2xl font-extrabold text-wise-forest">
                Panel Ownet
              </h1>
              <p className="text-xs font-medium text-muted">
                Acceso protegido con Supabase Auth
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-wise-bright/45 px-3 py-1 text-[11px] font-bold text-wise-forest">
              <ImagePlus className="size-3.5" aria-hidden="true" />
              <span>Fotos WebP: crear, editar y borrar</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-stone px-3 py-1 text-[11px] font-bold text-wise-forest">
              <MessageSquare className="size-3.5" aria-hidden="true" />
              <span>Comentarios: revisar, editar y borrar</span>
            </span>
          </div>

          <form onSubmit={handleLogin} className="mt-5 space-y-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="admin-email">Correo administrador</Label>
              <Input
                id="admin-email"
                type="email"
                required
                placeholder="ownet.contacto@gmail.com"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="h-12 bg-canvas"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="admin-password">Contraseña</Label>
              <Input
                id="admin-password"
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="h-12 bg-canvas"
              />
            </div>

            {loginError && (
              <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-xl bg-wise-bright px-5 py-2.5 text-sm font-bold text-wise-forest hover:bg-wise-bright-hover"
            >
              {loginLoading ? "Entrando..." : "Entrar al panel"}
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[1320px] px-4 pt-8 pb-24 sm:px-6 sm:pt-12">
      {/* Header + Supabase Connection Status */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-wise-forest px-3 py-1 font-mono text-[11px] font-bold text-wise-bright">
              ADMIN OWNET
            </span>
            <span
              className={cn(
                "rounded-full px-3 py-1 font-mono text-[11px] font-semibold",
                isSupabaseConfigured
                  ? "bg-wise-bright/60 text-wise-forest"
                  : "bg-pastel-amber/60 text-wise-forest"
              )}
            >
              {isSupabaseConfigured
                ? "Conectado a Supabase en vivo"
                : "Modo local activo · Configura .env para sincronizar Supabase"}
            </span>
          </div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-wise-forest sm:text-4xl">
            Gestión de Fotos WebP y Reseñas
          </h1>
          <p className="max-w-2xl text-sm text-muted">
            Sube fotos y se comprimirán automáticamente a formato <strong>WebP</strong> antes de publicarse en la galería. Además, revisa y aprueba las reseñas de los clientes o importa reseñas reales de Google Maps.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="/"
            className="rounded-full bg-stone px-4 py-2 text-xs font-bold text-wise-forest hover:bg-stone-deep"
          >
            Ver web pública
          </a>
          {isSupabaseConfigured && (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-wise-forest px-4 py-2 text-xs font-bold text-wise-bright"
            >
              <LogOut className="size-3.5" aria-hidden="true" />
              Salir
            </button>
          )}
        </div>
      </div>

      {/* Main Tabs */}
      <div className="mt-7 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab("photos")}
          aria-pressed={tab === "photos"}
          className={cn(
            "inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-sm font-bold transition-all",
            tab === "photos"
              ? "bg-wise-forest text-wise-bright shadow-sm"
              : "bg-surface text-wise-forest hover:bg-stone"
          )}
        >
          <ImagePlus className="size-4" aria-hidden="true" />
          <span>Fotos: Crear, Editar y Borrar ({photos.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setTab("reviews")}
          aria-pressed={tab === "reviews"}
          className={cn(
            "inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-sm font-bold transition-all",
            tab === "reviews"
              ? "bg-wise-forest text-wise-bright shadow-sm"
              : "bg-surface text-wise-forest hover:bg-stone"
          )}
        >
          <MessageSquare className="size-4" aria-hidden="true" />
          <span>Comentarios: Editar, Aprobar y Borrar ({reviews.length})</span>
          {pendingCount > 0 && (
            <span className="rounded-full bg-pastel-amber px-2 py-0.5 font-mono text-[11px] font-bold text-wise-forest">
              {pendingCount} pendientes
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setTab("brand")}
          aria-pressed={tab === "brand"}
          className={cn(
            "inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-sm font-bold transition-all",
            tab === "brand"
              ? "bg-wise-forest text-wise-bright shadow-sm"
              : "bg-surface text-wise-forest hover:bg-stone"
          )}
        >
          <Sparkles className="size-4" aria-hidden="true" />
          <span>Logos SVG ({BRAND_SVG_ASSETS.length})</span>
        </button>
      </div>

      {/* ===================================================================== */}
      {/* TAB 1: DIRECT WEBP COMPRESSOR, CONVERTER & PHOTO GALLERY MANAGER      */}
      {/* ===================================================================== */}
      {tab === "photos" && (
        <div className="mt-6 space-y-8">
          <div className="ownet-card rounded-[26px] bg-surface p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-stone pb-5 lg:flex-row lg:items-end">
              <div>
                <h2 className="font-display text-xl font-extrabold text-wise-forest">
                  Compresor y conversor directo a WebP
                </h2>
                <p className="mt-1 text-xs text-muted">
                  Acepta JPG, PNG, HEIC o WebP. Todo se convierte y comprime en el navegador antes de subirlo a Supabase Storage.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <label className="flex flex-col gap-1 text-xs font-bold text-wise-forest">
                  <span>Calidad WebP: {quality}%</span>
                  <input
                    type="range"
                    min={50}
                    max={95}
                    step={1}
                    value={quality}
                    onChange={(e) => setQuality(Number(e.target.value))}
                    className="w-36 accent-wise-forest"
                  />
                </label>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="webp-max-dim">Resolución máx.</Label>
                  <Select
                    value={String(maxDimension)}
                    onValueChange={(val) => {
                      if (val) setMaxDimension(Number(val));
                    }}
                    items={[
                      { value: "1200", label: "1200 px (Ultra rápida)" },
                      { value: "1600", label: "1600 px (Recomendada)" },
                      { value: "1920", label: "1920 px (Alta nitidez)" },
                    ]}
                  >
                    <SelectTrigger
                      id="webp-max-dim"
                      className="h-10 min-w-[190px] bg-canvas text-xs"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1200">1200 px (Ultra rápida)</SelectItem>
                      <SelectItem value="1600">1600 px (Recomendada)</SelectItem>
                      <SelectItem value="1920">1920 px (Alta nitidez)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Dropzone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                if (e.dataTransfer.files) processFiles(e.dataTransfer.files);
              }}
              className={cn(
                "mt-5 flex flex-col items-center justify-center gap-3 rounded-[22px] border-2 border-dashed p-8 text-center transition-colors",
                dragActive
                  ? "border-wise-leaf bg-wise-bright/20"
                  : "border-wise-forest/20 bg-canvas/80"
              )}
            >
              <span className="flex size-13 items-center justify-center rounded-2xl bg-wise-bright text-wise-forest">
                <Upload className="size-6" aria-hidden="true" />
              </span>
              <div className="space-y-1">
                <p className="font-display text-base font-bold text-wise-forest">
                  {compressing
                    ? "Comprimiendo y convirtiendo a WebP..."
                    : "Arrastra tus fotos aquí o pulsa para seleccionarlas"}
                </p>
                <p className="text-xs text-muted">
                  Puedes seleccionar varias fotos a la vez. Se mostrarán los KB ahorrados antes de publicar.
                </p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="visually-hidden"
                onChange={(e) => {
                  if (e.target.files) processFiles(e.target.files);
                  e.target.value = "";
                }}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="min-h-[42px] cursor-pointer rounded-full bg-wise-forest px-5 py-2 text-xs font-bold text-wise-bright hover:bg-wise-forest-soft"
              >
                Elegir fotos desde mi dispositivo
              </button>
            </div>

            {photoMessage && (
              <div
                role="status"
                aria-live="polite"
                className="mt-4 rounded-2xl bg-wise-bright/40 px-4 py-3 text-xs font-semibold text-wise-forest"
              >
                {photoMessage}
              </div>
            )}

            {/* Converted WebP Preview Queue */}
            {pendingItems.length > 0 && (
              <div className="mt-6 space-y-4">
                <h3 className="font-display text-base font-extrabold text-wise-forest">
                  Fotos convertidas listas para publicar ({pendingItems.length})
                </h3>
                <div className="grid gap-5 lg:grid-cols-2">
                  {pendingItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col gap-4 rounded-[22px] border border-wise-forest/12 bg-canvas p-4 sm:flex-row"
                    >
                      <div className="relative aspect-16/10 w-full shrink-0 overflow-hidden rounded-xl bg-stone sm:w-44">
                        <img
                          src={item.result.dataUrl}
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute top-2 left-2 rounded-full bg-wise-forest/85 px-2 py-0.5 font-mono text-[10px] font-bold text-wise-bright">
                          -{item.result.savingsPct}% WebP
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between gap-3">
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-mono text-[11px] font-semibold text-muted">
                              {item.result.originalKb} KB →{" "}
                              <span className="text-wise-forest font-bold">
                                {item.result.webpKb} KB
                              </span>{" "}
                              · {item.result.width}×{item.result.height}px
                            </p>
                            <button
                              type="button"
                              onClick={() =>
                                setPendingItems((prev) =>
                                  prev.filter((i) => i.id !== item.id)
                                )
                              }
                              aria-label="Descartar"
                              className="cursor-pointer rounded-full p-1 text-muted hover:bg-stone hover:text-ink"
                            >
                              <X className="size-4" aria-hidden="true" />
                            </button>
                          </div>

                          <Input
                            type="text"
                            value={item.title}
                            onChange={(e) =>
                              setPendingItems((prev) =>
                                prev.map((i) =>
                                  i.id === item.id
                                    ? { ...i, title: e.target.value }
                                    : i
                                )
                              )
                            }
                            placeholder="Título descriptivo para SEO"
                            className="h-10 text-xs font-semibold"
                          />

                          <div className="grid grid-cols-2 gap-2">
                            <Select
                              value={item.serviceId}
                              onValueChange={(val) => {
                                if (!val) return;
                                setPendingItems((prev) =>
                                  prev.map((i) =>
                                    i.id === item.id
                                      ? {
                                          ...i,
                                          serviceId: String(val) as ServiceId,
                                        }
                                      : i
                                  )
                                );
                              }}
                              items={dict.servicesSection.items.map((srv) => ({
                                value: srv.id,
                                label: srv.title,
                              }))}
                            >
                              <SelectTrigger className="h-9 px-2.5 text-[11px]">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {dict.servicesSection.items.map((srv) => (
                                  <SelectItem key={srv.id} value={srv.id}>
                                    {srv.title}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>

                            <Select
                              value={item.town}
                              onValueChange={(val) => {
                                if (!val) return;
                                setPendingItems((prev) =>
                                  prev.map((i) =>
                                    i.id === item.id
                                      ? { ...i, town: String(val) }
                                      : i
                                  )
                                );
                              }}
                              items={COVERAGE_ZONES.map((z) => ({
                                value: z.name,
                                label: z.name,
                              }))}
                            >
                              <SelectTrigger className="h-9 px-2.5 text-[11px]">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {COVERAGE_ZONES.map((z) => (
                                  <SelectItem key={z.slug} value={z.name}>
                                    {z.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            disabled={item.uploading}
                            onClick={() => handlePublishItem(item)}
                            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full bg-wise-bright px-4 py-1.5 text-xs font-bold text-wise-forest hover:bg-wise-bright-hover disabled:opacity-60"
                          >
                            <CheckCircle2 className="size-3.5" aria-hidden="true" />
                            <span>
                              {item.uploading
                                ? "Subiendo..."
                                : "Publicar WebP en la web"}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              recompressItem(item.id, quality, maxDimension)
                            }
                            className="cursor-pointer rounded-full bg-stone px-3 py-1.5 text-[11px] font-semibold text-wise-forest hover:bg-stone-deep"
                          >
                            Re-comprimir ({quality}%)
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDownloadWebP(item)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-stone px-3 py-1.5 text-[11px] font-semibold text-wise-forest hover:bg-stone-deep"
                          >
                            <Download className="size-3" aria-hidden="true" />
                            <span>.webp</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Existing Gallery Photos Manager */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-xl font-extrabold text-wise-forest">
                Galería publicada ({photos.length})
              </h2>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-wise-bright px-4 py-2 text-xs font-bold text-wise-forest shadow-xs hover:bg-wise-bright-hover"
              >
                <Plus className="size-4" aria-hidden="true" />
                <span>Crear nueva foto</span>
              </button>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map((photo) => {
                const isEditing = editingPhotoId === photo.id;
                const isConfirmingDelete = confirmDeletePhotoId === photo.id;
                const srvTitle =
                  dict.servicesSection.items.find(
                    (s) => s.id === photo.service_id
                  )?.title ?? photo.service_id;

                return (
                  <div
                    key={photo.id}
                    className={cn(
                      "ownet-card flex flex-col overflow-hidden rounded-[22px] bg-surface",
                      !photo.published && !isEditing && "opacity-65"
                    )}
                  >
                    <div className="relative aspect-16/10 bg-stone">
                      <img
                        src={
                          isEditing && editPhotoReplacement
                            ? editPhotoReplacement.dataUrl
                            : photo.image_url
                        }
                        alt={photo.title}
                        className="h-full w-full object-cover"
                      />
                      <span
                        className={cn(
                          "absolute top-2.5 right-2.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold",
                          photo.published
                            ? "bg-wise-bright text-wise-forest"
                            : "bg-stone text-muted"
                        )}
                      >
                        {photo.published ? "Visible" : "Oculta"}
                      </span>
                      {isEditing && editPhotoReplacement && (
                        <span className="absolute top-2.5 left-2.5 rounded-full bg-wise-forest/90 px-2.5 py-0.5 font-mono text-[10px] font-bold text-wise-bright">
                          Nueva WebP · {editPhotoReplacement.webpKb} KB
                        </span>
                      )}
                    </div>

                    {isEditing ? (
                      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                        <div className="space-y-2.5">
                          <div className="space-y-1">
                            <Label className="text-[11px]">Título</Label>
                            <Input
                              type="text"
                              value={editPhotoTitle}
                              onChange={(e) => setEditPhotoTitle(e.target.value)}
                              className="h-9 bg-canvas text-xs font-semibold"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div className="space-y-1">
                              <Label className="text-[11px]">Servicio</Label>
                              <Select
                                value={editPhotoService}
                                onValueChange={(val) => {
                                  if (val) setEditPhotoService(String(val) as ServiceId);
                                }}
                                items={dict.servicesSection.items.map((srv) => ({
                                  value: srv.id,
                                  label: srv.title,
                                }))}
                              >
                                <SelectTrigger className="h-9 bg-canvas px-2.5 text-[11px]">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {dict.servicesSection.items.map((srv) => (
                                    <SelectItem key={srv.id} value={srv.id}>
                                      {srv.title}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>

                            <div className="space-y-1">
                              <Label className="text-[11px]">Población</Label>
                              <Select
                                value={editPhotoTown}
                                onValueChange={(val) => {
                                  if (val) setEditPhotoTown(String(val));
                                }}
                                items={COVERAGE_ZONES.map((z) => ({
                                  value: z.name,
                                  label: z.name,
                                }))}
                              >
                                <SelectTrigger className="h-9 bg-canvas px-2.5 text-[11px]">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {COVERAGE_ZONES.map((z) => (
                                    <SelectItem key={z.slug} value={z.name}>
                                      {z.name}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <Label className="text-[11px]">
                              Reemplazar imagen (opcional, → WebP)
                            </Label>
                            <Input
                              type="file"
                              accept="image/*"
                              onChange={(e) => {
                                handleEditPhotoFileChange(e.target.files?.[0]);
                                e.target.value = "";
                              }}
                              className="h-auto bg-canvas px-2.5 py-2 text-[11px] font-medium"
                            />
                          </div>
                        </div>

                        <div className="flex items-center justify-end gap-2 border-t border-stone pt-3">
                          <button
                            type="button"
                            onClick={cancelEditPhoto}
                            className="cursor-pointer rounded-full bg-stone px-3.5 py-1.5 text-xs font-bold text-wise-forest hover:bg-stone-deep"
                          >
                            Cancelar
                          </button>
                          <button
                            type="button"
                            disabled={editPhotoSaving || !editPhotoTitle.trim()}
                            onClick={() => handleSavePhotoEdit(photo)}
                            className="cursor-pointer rounded-full bg-wise-bright px-4 py-1.5 text-xs font-bold text-wise-forest hover:bg-wise-bright-hover disabled:opacity-60"
                          >
                            {editPhotoSaving ? "Guardando..." : "Guardar cambios"}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                        <div>
                          <p className="font-display text-sm font-bold text-wise-forest">
                            {photo.title}
                          </p>
                          <p className="mt-0.5 text-xs text-muted">
                            {srvTitle} · {photo.town}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone pt-3">
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => startEditPhoto(photo)}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-wise-bright/60 px-3 py-1.5 text-xs font-bold text-wise-forest hover:bg-wise-bright"
                            >
                              <Pencil className="size-3.5" aria-hidden="true" />
                              <span>Editar</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleTogglePublished(photo)}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-stone px-3 py-1.5 text-xs font-semibold text-wise-forest hover:bg-stone-deep"
                            >
                              {photo.published ? (
                                <EyeOff className="size-3.5" aria-hidden="true" />
                              ) : (
                                <Eye className="size-3.5" aria-hidden="true" />
                              )}
                              <span>{photo.published ? "Ocultar" : "Mostrar"}</span>
                            </button>
                          </div>

                          {isConfirmingDelete ? (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleDeletePhoto(photo)}
                                className="cursor-pointer rounded-full bg-red-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-700"
                              >
                                Confirmar
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeletePhotoId(null)}
                                className="cursor-pointer rounded-full bg-stone px-2.5 py-1.5 text-xs font-semibold text-wise-forest"
                              >
                                No
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeletePhotoId(photo.id)}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                            >
                              <Trash2 className="size-3.5" aria-hidden="true" />
                              <span>Eliminar</span>
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: REVIEWS MODERATION & GOOGLE REVIEWS IMPORTER                   */}
      {/* ===================================================================== */}
      {tab === "reviews" && (
        <div className="mt-6 space-y-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: `Todas (${reviews.length})` },
                  { id: "pending", label: `Pendientes (${pendingCount})` },
                  { id: "approved", label: `Publicadas (${approvedCount})` },
                  { id: "rejected", label: `Ocultas (${rejectedCount})` },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setReviewFilter(f.id)}
                  className={cn(
                    "cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-colors",
                    reviewFilter === f.id
                      ? "bg-wise-forest text-wise-bright"
                      : "bg-surface text-wise-forest hover:bg-stone"
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowGoogleForm((o) => !o)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-wise-bright px-4 py-2 text-xs font-bold text-wise-forest hover:bg-wise-bright-hover"
            >
              <Plus className="size-4" aria-hidden="true" />
              <span>Importar reseña real de Google</span>
            </button>
          </div>

          {pendingCount > 0 && reviewFilter !== "pending" && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-pastel-amber/60 px-4 py-3 text-xs font-semibold text-wise-forest">
              <span>
                Tienes {pendingCount}{" "}
                {pendingCount === 1
                  ? "reseña pendiente de revisión"
                  : "reseñas pendientes de revisión"}{" "}
                enviadas desde la web.
              </span>
              <button
                type="button"
                onClick={() => setReviewFilter("pending")}
                className="cursor-pointer rounded-full bg-wise-forest px-3.5 py-1.5 text-xs font-bold text-wise-bright"
              >
                Revisar ahora
              </button>
            </div>
          )}

          {reviewMessage && (
            <div
              role="status"
              className="rounded-2xl bg-wise-bright/40 px-4 py-3 text-xs font-semibold text-wise-forest"
            >
              {reviewMessage}
            </div>
          )}

          {showGoogleForm && (
            <form
              onSubmit={handleAddGoogleReview}
              className="ownet-card space-y-4 rounded-[24px] bg-surface p-6"
            >
              <h3 className="font-display text-lg font-extrabold text-wise-forest">
                Añadir reseña real de Google Maps
              </h3>
              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                <Input
                  type="text"
                  required
                  placeholder="Nombre del cliente en Google"
                  value={gName}
                  onChange={(e) => setGName(e.target.value)}
                  className="h-10 bg-canvas text-xs font-semibold"
                />
                <Select
                  value={gTown}
                  onValueChange={(val) => {
                    if (val) setGTown(String(val));
                  }}
                  items={COVERAGE_ZONES.map((z) => ({
                    value: z.name,
                    label: z.name,
                  }))}
                >
                  <SelectTrigger className="h-10 bg-canvas text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {COVERAGE_ZONES.map((z) => (
                      <SelectItem key={z.slug} value={z.name}>
                        {z.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select
                  value={gService}
                  onValueChange={(val) => {
                    if (val) setGService(String(val));
                  }}
                  items={dict.servicesSection.items.map((srv) => ({
                    value: srv.title,
                    label: srv.title,
                  }))}
                >
                  <SelectTrigger className="h-10 bg-canvas text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {dict.servicesSection.items.map((srv) => (
                      <SelectItem key={srv.id} value={srv.title}>
                        {srv.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select
                  value={String(gRating)}
                  onValueChange={(val) => {
                    if (val) setGRating(Number(val));
                  }}
                  items={[5, 4, 3, 2, 1].map((n) => ({
                    value: String(n),
                    label: `${n} estrellas`,
                  }))}
                >
                  <SelectTrigger className="h-10 bg-canvas text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[5, 4, 3, 2, 1].map((n) => (
                      <SelectItem key={n} value={String(n)}>
                        {n} estrellas
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Input
                type="text"
                placeholder="Resumen corto opcional (ej. Fin de obra impecable)"
                value={gHighlight}
                onChange={(e) => setGHighlight(e.target.value)}
                className="h-10 bg-canvas text-xs font-semibold"
              />
              <Textarea
                required
                rows={3}
                placeholder="Texto exacto de la reseña en Google Maps..."
                value={gQuote}
                onChange={(e) => setGQuote(e.target.value)}
                className="bg-canvas text-xs font-medium"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowGoogleForm(false)}
                  className="cursor-pointer rounded-full bg-stone px-4 py-2 text-xs font-bold text-wise-forest"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-wise-forest px-5 py-2 text-xs font-bold text-wise-bright"
                >
                  Publicar reseña de Google
                </button>
              </div>
            </form>
          )}

          {/* Review Cards Queue */}
          <div className="space-y-3">
            {filteredReviews.length === 0 ? (
              <div className="ownet-card rounded-[22px] bg-surface p-8 text-center text-sm text-muted">
                No hay reseñas en este filtro.
              </div>
            ) : (
              filteredReviews.map((rev) => {
                const isEditing = editingReviewId === rev.id;
                const isConfirmingDelete = confirmDeleteReviewId === rev.id;

                return (
                  <div
                    key={rev.id}
                    className="ownet-card rounded-[22px] bg-surface p-5"
                  >
                    {isEditing ? (
                      <div className="space-y-3.5">
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                          <Input
                            type="text"
                            required
                            value={editRevName}
                            onChange={(e) => setEditRevName(e.target.value)}
                            placeholder="Nombre"
                            className="h-10 bg-canvas text-xs font-semibold"
                          />
                          <Select
                            value={editRevTown}
                            onValueChange={(val) => {
                              if (val) setEditRevTown(String(val));
                            }}
                            items={COVERAGE_ZONES.map((z) => ({
                              value: z.name,
                              label: z.name,
                            }))}
                          >
                            <SelectTrigger className="h-10 bg-canvas text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {COVERAGE_ZONES.map((z) => (
                                <SelectItem key={z.slug} value={z.name}>
                                  {z.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <Select
                            value={editRevService}
                            onValueChange={(val) => {
                              if (val) setEditRevService(String(val));
                            }}
                            items={dict.servicesSection.items.map((srv) => ({
                              value: srv.title,
                              label: srv.title,
                            }))}
                          >
                            <SelectTrigger className="h-10 bg-canvas text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {dict.servicesSection.items.map((srv) => (
                                <SelectItem key={srv.id} value={srv.title}>
                                  {srv.title}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <Select
                            value={String(editRevRating)}
                            onValueChange={(val) => {
                              if (val) setEditRevRating(Number(val));
                            }}
                            items={[5, 4, 3, 2, 1].map((n) => ({
                              value: String(n),
                              label: `${n} estrellas`,
                            }))}
                          >
                            <SelectTrigger className="h-10 bg-canvas text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {[5, 4, 3, 2, 1].map((n) => (
                                <SelectItem key={n} value={String(n)}>
                                  {n} estrellas
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <Input
                          type="text"
                          value={editRevHighlight}
                          onChange={(e) => setEditRevHighlight(e.target.value)}
                          placeholder="Resumen destacado (opcional)"
                          className="h-10 bg-canvas text-xs font-semibold"
                        />

                        <Textarea
                          rows={3}
                          value={editRevQuote}
                          onChange={(e) => setEditRevQuote(e.target.value)}
                          className="bg-canvas text-xs font-medium"
                        />

                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingReviewId(null)}
                            className="cursor-pointer rounded-full bg-stone px-4 py-2 text-xs font-bold text-wise-forest"
                          >
                            Cancelar
                          </button>
                          <button
                            type="button"
                            disabled={
                              editRevSaving ||
                              !editRevName.trim() ||
                              !editRevQuote.trim()
                            }
                            onClick={() => handleSaveReviewEdit(rev.id)}
                            className="cursor-pointer rounded-full bg-wise-bright px-5 py-2 text-xs font-bold text-wise-forest hover:bg-wise-bright-hover disabled:opacity-60"
                          >
                            {editRevSaving ? "Guardando..." : "Guardar cambios"}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                        <div className="min-w-0 flex-1 space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-display text-base font-bold text-wise-forest">
                              {rev.author_name}
                            </span>
                            <span
                              className={cn(
                                "rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase",
                                rev.source === "google"
                                  ? "bg-blue-50 text-blue-800"
                                  : "bg-stone text-wise-forest"
                              )}
                            >
                              {rev.source === "google" ? "Google Maps" : "Web"}
                            </span>
                            <span
                              className={cn(
                                "rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase",
                                rev.status === "approved"
                                  ? "bg-wise-bright/60 text-wise-forest"
                                  : rev.status === "pending"
                                    ? "bg-pastel-amber/70 text-wise-forest"
                                    : "bg-red-50 text-red-700"
                              )}
                            >
                              {rev.status === "approved"
                                ? "Publicada"
                                : rev.status === "pending"
                                  ? "Pendiente"
                                  : "Oculta"}
                            </span>
                            <span className="inline-flex items-center gap-0.5 text-wise-forest">
                              {Array.from({ length: rev.rating }).map((_, i) => (
                                <Star
                                  key={i}
                                  className="size-3.5 fill-wise-forest"
                                  aria-hidden="true"
                                />
                              ))}
                            </span>
                          </div>
                          <p className="text-sm leading-relaxed text-ink">
                            “{rev.quote}”
                          </p>
                          <p className="text-xs font-medium text-muted">
                            {rev.town} · {rev.service_tag}
                          </p>
                        </div>

                        <div className="flex shrink-0 flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => startEditReview(rev)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-stone px-3.5 py-2 text-xs font-bold text-wise-forest hover:bg-stone-deep"
                          >
                            <Pencil className="size-3.5" aria-hidden="true" />
                            Editar
                          </button>
                          {rev.status !== "approved" && (
                            <button
                              type="button"
                              onClick={() => handleSetReviewStatus(rev.id, "approved")}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-wise-bright px-3.5 py-2 text-xs font-bold text-wise-forest hover:bg-wise-bright-hover"
                            >
                              <Check className="size-3.5" aria-hidden="true" />
                              Aprobar
                            </button>
                          )}
                          {rev.status !== "rejected" && (
                            <button
                              type="button"
                              onClick={() => handleSetReviewStatus(rev.id, "rejected")}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-stone px-3.5 py-2 text-xs font-bold text-wise-forest hover:bg-stone-deep"
                            >
                              <EyeOff className="size-3.5" aria-hidden="true" />
                              Ocultar
                            </button>
                          )}
                          {isConfirmingDelete ? (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleDeleteReview(rev.id)}
                                className="cursor-pointer rounded-full bg-red-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-red-700"
                              >
                                Confirmar
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteReviewId(null)}
                                className="cursor-pointer rounded-full bg-stone px-3 py-2 text-xs font-semibold text-wise-forest"
                              >
                                No
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteReviewId(rev.id)}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-red-50 px-3.5 py-2 text-xs font-bold text-red-700 hover:bg-red-100"
                            >
                              <Trash2 className="size-3.5" aria-hidden="true" />
                              Eliminar
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: BRAND LOGO SUITE (STRICTLY 3 COLORS, DOWNLOADABLE .SVG)        */}
      {/* ===================================================================== */}
      {tab === "brand" && (
        <div className="mt-6 space-y-6">
          <div className="ownet-card flex flex-col justify-between gap-4 rounded-[26px] bg-surface p-6 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <h2 className="font-display text-xl font-extrabold text-wise-forest">
                Identidad Visual Ownet · Suite de Logos SVG
              </h2>
              <p className="text-xs text-muted">
                Trébol de 4 hojas blanco dentro de gota y media luna. Solo verde oscuro oficial y blanco puro de <code>globals.css</code>.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-stone px-3 py-1 text-wise-forest">
                <span className="size-3 rounded-full bg-[#163300]" aria-hidden="true" />
                #163300
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-stone px-3 py-1 text-wise-forest">
                <span className="size-3 rounded-full border border-wise-forest/25 bg-white" aria-hidden="true" />
                #FFFFFF
              </span>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BRAND_SVG_ASSETS.map((asset) => (
              <div
                key={asset.file}
                className="ownet-card flex flex-col overflow-hidden rounded-[22px] bg-surface"
              >
                <div
                  className={cn(
                    "flex h-48 items-center justify-center p-6",
                    asset.darkBg ? "bg-[#163300]" : "bg-[#F5F3EE]"
                  )}
                >
                  <img
                    src={asset.file}
                    alt={asset.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                  <div>
                    <p className="font-display text-sm font-bold text-wise-forest">
                      {asset.name}
                    </p>
                    <p className="text-xs text-muted">{asset.desc}</p>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-stone pt-3">
                    <span className="truncate font-mono text-[10px] font-semibold text-muted">
                      {asset.file}
                    </span>
                    <a
                      href={asset.file}
                      download
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-wise-bright px-3.5 py-1.5 text-xs font-bold text-wise-forest hover:bg-wise-bright-hover"
                    >
                      <Download className="size-3.5" aria-hidden="true" />
                      <span>Descargar .SVG</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
