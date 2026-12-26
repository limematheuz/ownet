import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  ImagePlus,
  KeyRound,
  Layers,
  LogOut,
  MessageSquare,
  MoveHorizontal,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Star,
  Trash2,
  Upload,
  UserCog,
  X,
} from "lucide-react";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { OwnetLogo } from "@/components/ui/logo";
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
  adminResetBeforeAfterCase,
  adminSetReviewStatus,
  adminSignIn,
  adminSignOut,
  adminTogglePhotoPublished,
  adminUpdateBeforeAfterImage,
  adminUpdatePassword,
  adminUpdatePhoto,
  adminUpdateReview,
  adminUploadPhotoWebP,
  DEFAULT_BEFORE_AFTER_MEDIA,
  fetchBeforeAfterMedia,
  getAdminUser,
  isSupabaseConfigured,
  type BeforeAfterCaseId,
  type BeforeAfterMediaRecord,
  type GalleryPhotoRecord,
  type ReviewRecord,
} from "@/lib/supabase";
import {
  compressImageToWebP,
  type WebPCompressionResult,
} from "@/lib/webp-compressor";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";

type AdminTab = "photos" | "before-after" | "reviews" | "brand" | "profile";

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

interface BrandSvgAsset {
  name: string;
  desc: string;
  file: string;
  darkBg: boolean;
  format: "icon" | "vertical" | "horizontal" | "social";
  tone: "forest" | "white";
}

const BRAND_SVG_ASSETS: readonly BrandSvgAsset[] = [
  {
    name: "Solo logo (Forest)",
    desc: "Isotipo verde oscuro #163300 + trébol blanco",
    file: "/brand/ownet-solo-logo.svg",
    darkBg: false,
    format: "icon",
    tone: "forest",
  },
  {
    name: "Solo logo (todo blanco)",
    desc: "Isotipo blanco puro para fondos oscuros",
    file: "/brand/ownet-solo-logo-oscuro.svg",
    darkBg: true,
    format: "icon",
    tone: "white",
  },
  {
    name: "Vertical con nombre",
    desc: "Isotipo arriba + OWNET abajo (#163300)",
    file: "/brand/ownet-vertical.svg",
    darkBg: false,
    format: "vertical",
    tone: "forest",
  },
  {
    name: "Vertical todo blanco",
    desc: "Lockup vertical blanco para fondos oscuros",
    file: "/brand/ownet-vertical-oscuro.svg",
    darkBg: true,
    format: "vertical",
    tone: "white",
  },
  {
    name: "Horizontal con nombre",
    desc: "Ideal para cabeceras, presupuestos y PDF",
    file: "/brand/ownet-horizontal.svg",
    darkBg: false,
    format: "horizontal",
    tone: "forest",
  },
  {
    name: "Horizontal todo blanco",
    desc: "Logo principal de la barra de navegación",
    file: "/brand/ownet-horizontal-oscuro.svg",
    darkBg: true,
    format: "horizontal",
    tone: "white",
  },
  {
    name: "Redes sociales (Forest)",
    desc: "1080×1080 fondo #163300 + logo blanco",
    file: "/brand/ownet-redes-sociales-forest.svg",
    darkBg: true,
    format: "social",
    tone: "white",
  },
  {
    name: "Redes sociales (Blanco)",
    desc: "1080×1080 fondo blanco + logo #163300",
    file: "/brand/ownet-redes-sociales-blanco.svg",
    darkBg: false,
    format: "social",
    tone: "forest",
  },
  {
    name: "Favicon Web",
    desc: "64×64 para pestañas del navegador",
    file: "/favicon.svg",
    darkBg: false,
    format: "social",
    tone: "forest",
  },
];

const SHORT_SERVICE_LABELS: Record<ServiceId, string> = {
  turisticos: "Turísticos",
  hogares: "Hogar",
  oficinas: "Oficinas",
  "fin-de-obra": "Fin de Obra",
  cristales: "Cristales",
};

export function AdminDashboard({ dict }: { dict: Dictionary }) {
  const [tab, setTab] = useState<AdminTab>("photos");
  const [authReady, setAuthReady] = useState(false);
  const [authedEmail, setAuthedEmail] = useState<string | null>(null);
  const [lastSignInAt, setLastSignInAt] = useState<string | null>(null);

  // Login State (password kept ONLY in ephemeral memory for current session reveal)
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPw, setShowLoginPw] = useState(false);
  const [sessionPasswordPlain, setSessionPasswordPlain] = useState<string | null>(null);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginLoading, setLoginLoading] = useState(false);

  // Photos + WebP Compressor State
  const [quality, setQuality] = useState(82);
  const [maxDimension, setMaxDimension] = useState(1600);
  const [uploadPanelOpen, setUploadPanelOpen] = useState(false);
  const [pendingItems, setPendingItems] = useState<PendingUploadItem[]>([]);
  const [compressing, setCompressing] = useState(false);
  const [photos, setPhotos] = useState<GalleryPhotoRecord[]>([]);
  const [photoMessage, setPhotoMessage] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Gallery Filters
  const [photoCategoryFilter, setPhotoCategoryFilter] = useState<"all" | ServiceId>("all");
  const [photoVisibilityFilter, setPhotoVisibilityFilter] = useState<"all" | "visible" | "hidden">("all");
  const [photoTownFilter, setPhotoTownFilter] = useState<string>("all");
  const [photoSearch, setPhotoSearch] = useState("");

  // Photo Edit & Delete Confirm State
  const [editingPhotoId, setEditingPhotoId] = useState<string | null>(null);
  const [editPhotoTitle, setEditPhotoTitle] = useState("");
  const [editPhotoService, setEditPhotoService] = useState<ServiceId>("turisticos");
  const [editPhotoTown, setEditPhotoTown] = useState("L'Escala");
  const [editPhotoReplacement, setEditPhotoReplacement] =
    useState<WebPCompressionResult | null>(null);
  const [editPhotoSaving, setEditPhotoSaving] = useState(false);
  const [confirmDeletePhotoId, setConfirmDeletePhotoId] = useState<string | null>(null);

  // Before / After Editable Media State & Filters
  const [baMedia, setBaMedia] = useState<
    Record<BeforeAfterCaseId, BeforeAfterMediaRecord>
  >({
    coastal: { ...DEFAULT_BEFORE_AFTER_MEDIA.coastal },
    obra: { ...DEFAULT_BEFORE_AFTER_MEDIA.obra },
    turistico: { ...DEFAULT_BEFORE_AFTER_MEDIA.turistico },
  });
  const [baFilterCase, setBaFilterCase] = useState<"all" | BeforeAfterCaseId>("all");
  const [baFilterStatus, setBaFilterStatus] = useState<"all" | "custom" | "default">("all");
  const [baBusyKey, setBaBusyKey] = useState<string | null>(null);
  const [baMessage, setBaMessage] = useState<string | null>(null);

  // Reviews Moderation State & Filters
  const [reviews, setReviews] = useState<ReviewRecord[]>([]);
  const [reviewFilter, setReviewFilter] = useState<
    "all" | "pending" | "approved" | "rejected"
  >("all");
  const [reviewSourceFilter, setReviewSourceFilter] = useState<"all" | "google" | "web">("all");
  const [reviewServiceFilter, setReviewServiceFilter] = useState<string>("all");
  const [reviewSearch, setReviewSearch] = useState("");

  const [showGoogleForm, setShowGoogleForm] = useState(false);
  const [gName, setGName] = useState("");
  const [gTown, setGTown] = useState("L'Escala");
  const [gService, setGService] = useState(dict.servicesSection.items[0]?.title ?? "");
  const [gRating, setGRating] = useState(5);
  const [gQuote, setGQuote] = useState("");
  const [gHighlight, setGHighlight] = useState("");
  const [reviewMessage, setReviewMessage] = useState<string | null>(null);

  // Review Edit & Delete Confirm State
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [editRevName, setEditRevName] = useState("");
  const [editRevTown, setEditRevTown] = useState("L'Escala");
  const [editRevService, setEditRevService] = useState(dict.servicesSection.items[0]?.title ?? "");
  const [editRevRating, setEditRevRating] = useState(5);
  const [editRevHighlight, setEditRevHighlight] = useState("");
  const [editRevQuote, setEditRevQuote] = useState("");
  const [editRevSaving, setEditRevSaving] = useState(false);
  const [confirmDeleteReviewId, setConfirmDeleteReviewId] = useState<string | null>(null);

  // Brand Filters
  const [brandFormatFilter, setBrandFormatFilter] = useState<"all" | BrandSvgAsset["format"]>("all");
  const [brandToneFilter, setBrandToneFilter] = useState<"all" | BrandSvgAsset["tone"]>("all");

  // Profile / Password State
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPw, setShowNewPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [pwSaving, setPwSaving] = useState(false);
  const [pwFeedback, setPwFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const loadData = async () => {
    try {
      const [pRows, rRows, baRows] = await Promise.all([
        adminFetchAllPhotos(),
        adminFetchAllReviews(dict.reviewsSection.items),
        fetchBeforeAfterMedia(),
      ]);
      setPhotos(pRows);
      setReviews(rRows);
      setBaMedia(baRows);
      if (pRows.length === 0) setUploadPanelOpen(true);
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
      if (t === "profile" || h === "perfil") {
        setTab("profile");
      } else if (t === "before-after" || h === "antes-despues") {
        setTab("before-after");
      } else if (t === "reviews" || h === "resenas" || h === "comentarios") {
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
        setLastSignInAt(user?.last_sign_in_at ?? null);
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
    setLastSignInAt(user.last_sign_in_at ?? null);
    setSessionPasswordPlain(loginPassword);
    setLoginPassword("");
    setShowLoginPw(false);
    await loadData();
  };

  const handleLogout = async () => {
    await adminSignOut();
    setAuthedEmail(null);
    setLastSignInAt(null);
    setSessionPasswordPlain(null);
    setShowCurrentPw(false);
    setPhotos([]);
    setReviews([]);
  };

  const processFiles = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList).filter((f) => f.type.startsWith("image/"));
    if (files.length === 0) return;

    setUploadPanelOpen(true);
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
        err instanceof Error ? err.message : "Error al comprimir la imagen a WebP."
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
        `Foto "${saved.title}" optimizada a WebP (${saved.webp_kb} KB) y publicada.`
      );
    } catch (err) {
      setPendingItems((prev) =>
        prev.map((i) => (i.id === item.id ? { ...i, uploading: false } : i))
      );
      setPhotoMessage(err instanceof Error ? err.message : "Error al subir la foto.");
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
          ? `"${photo.title}" visible en la galería.`
          : `"${photo.title}" ocultada de la galería.`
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
      setPhotoMessage(`Foto "${updated.title}" actualizada.`);
    } catch (err) {
      setPhotoMessage(
        err instanceof Error ? err.message : "Error al guardar los cambios."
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
      setPhotoMessage(`Foto "${photo.title}" eliminada.`);
    } catch (err) {
      setPhotoMessage(
        err instanceof Error ? err.message : "Error al eliminar la foto."
      );
    }
  };

  const handleBaImageUpload = async (
    caseId: BeforeAfterCaseId,
    side: "before" | "after",
    file?: File
  ) => {
    if (!file || !file.type.startsWith("image/")) return;
    const busyKey = `${caseId}-${side}`;
    setBaBusyKey(busyKey);
    setBaMessage(null);
    try {
      const compressed = await compressImageToWebP(file, {
        maxDimension,
        quality: quality / 100,
      });
      const prevPath =
        side === "before"
          ? baMedia[caseId]?.before_storage_path
          : baMedia[caseId]?.after_storage_path;
      const updated = await adminUpdateBeforeAfterImage({
        caseId,
        side,
        compressedFile: compressed.file,
        dataUrl: compressed.dataUrl,
        previousStoragePath: prevPath,
      });
      setBaMedia((prev) => ({ ...prev, [caseId]: updated }));
      setBaMessage(
        `Imagen ${side === "before" ? "ANTES" : "DESPUÉS"} actualizada en WebP (${compressed.webpKb} KB, -${compressed.savingsPct}%).`
      );
    } catch (err) {
      setBaMessage(
        err instanceof Error
          ? err.message
          : "Error al actualizar la imagen Antes/Después."
      );
    } finally {
      setBaBusyKey(null);
    }
  };

  const handleBaResetCase = async (caseId: BeforeAfterCaseId) => {
    setBaBusyKey(`${caseId}-reset`);
    setBaMessage(null);
    try {
      const prev = baMedia[caseId];
      const restored = await adminResetBeforeAfterCase(
        caseId,
        prev?.before_storage_path,
        prev?.after_storage_path
      );
      setBaMedia((map) => ({ ...map, [caseId]: restored }));
      setBaMessage(`Fotos originales restauradas para "${caseId}".`);
    } catch (err) {
      setBaMessage(
        err instanceof Error ? err.message : "Error al restaurar las fotos."
      );
    } finally {
      setBaBusyKey(null);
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
          ? "Reseña publicada en la web."
          : status === "rejected"
            ? "Reseña ocultada."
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
      setReviewMessage("Reseña eliminada.");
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
      setReviewMessage("Reseña de Google añadida y publicada.");
    } catch (err) {
      setReviewMessage(
        err instanceof Error ? err.message : "Error al añadir la reseña."
      );
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwFeedback(null);

    if (newPassword.trim().length < 8) {
      setPwFeedback({
        type: "error",
        text: "La nueva contraseña debe tener al menos 8 caracteres.",
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwFeedback({
        type: "error",
        text: "Las contraseñas no coinciden.",
      });
      return;
    }

    setPwSaving(true);
    const res = await adminUpdatePassword(newPassword);
    setPwSaving(false);

    if (res.ok) {
      setSessionPasswordPlain(newPassword.trim());
      setNewPassword("");
      setConfirmPassword("");
      setShowNewPw(false);
      setShowConfirmPw(false);
      setPwFeedback({
        type: "success",
        text: "Contraseña actualizada correctamente.",
      });
    } else {
      setPwFeedback({
        type: "error",
        text: res.error || "No se pudo actualizar la contraseña.",
      });
    }
  };

  // Filtered datasets
  const filteredPhotos = useMemo(() => {
    const q = photoSearch.trim().toLowerCase();
    return photos.filter((p) => {
      if (photoCategoryFilter !== "all" && p.service_id !== photoCategoryFilter)
        return false;
      if (photoVisibilityFilter === "visible" && !p.published) return false;
      if (photoVisibilityFilter === "hidden" && p.published) return false;
      if (photoTownFilter !== "all" && p.town !== photoTownFilter) return false;
      if (q && !`${p.title} ${p.town}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [photos, photoCategoryFilter, photoVisibilityFilter, photoTownFilter, photoSearch]);

  const hasPhotoFilters =
    photoCategoryFilter !== "all" ||
    photoVisibilityFilter !== "all" ||
    photoTownFilter !== "all" ||
    photoSearch.trim() !== "";

  const filteredBaCases = useMemo(() => {
    return dict.beforeAfterSection.cases.filter((baCase) => {
      if (baFilterCase !== "all" && baCase.id !== baFilterCase) return false;
      const rec = baMedia[baCase.id] ?? DEFAULT_BEFORE_AFTER_MEDIA[baCase.id];
      const isCustom =
        rec.before_image_url !== DEFAULT_BEFORE_AFTER_MEDIA[baCase.id].before_image_url ||
        rec.after_image_url !== DEFAULT_BEFORE_AFTER_MEDIA[baCase.id].after_image_url;
      if (baFilterStatus === "custom" && !isCustom) return false;
      if (baFilterStatus === "default" && isCustom) return false;
      return true;
    });
  }, [dict.beforeAfterSection.cases, baMedia, baFilterCase, baFilterStatus]);

  const pendingCount = reviews.filter((r) => r.status === "pending").length;
  const approvedCount = reviews.filter((r) => r.status === "approved").length;
  const rejectedCount = reviews.filter((r) => r.status === "rejected").length;

  const filteredReviews = useMemo(() => {
    const q = reviewSearch.trim().toLowerCase();
    return reviews.filter((r) => {
      if (reviewFilter !== "all" && r.status !== reviewFilter) return false;
      if (reviewSourceFilter !== "all" && r.source !== reviewSourceFilter) return false;
      if (reviewServiceFilter !== "all" && r.service_tag !== reviewServiceFilter)
        return false;
      if (
        q &&
        !`${r.author_name} ${r.quote} ${r.town} ${r.service_tag}`
          .toLowerCase()
          .includes(q)
      )
        return false;
      return true;
    });
  }, [reviews, reviewFilter, reviewSourceFilter, reviewServiceFilter, reviewSearch]);

  const hasReviewFilters =
    reviewFilter !== "all" ||
    reviewSourceFilter !== "all" ||
    reviewServiceFilter !== "all" ||
    reviewSearch.trim() !== "";

  const filteredBrands = useMemo(() => {
    return BRAND_SVG_ASSETS.filter((asset) => {
      if (brandFormatFilter !== "all" && asset.format !== brandFormatFilter)
        return false;
      if (brandToneFilter !== "all" && asset.tone !== brandToneFilter) return false;
      return true;
    });
  }, [brandFormatFilter, brandToneFilter]);

  const formattedLastSignIn = useMemo(() => {
    if (!lastSignInAt) return "Sesión actual";
    try {
      return new Intl.DateTimeFormat("es-ES", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(lastSignInAt));
    } catch {
      return lastSignInAt;
    }
  }, [lastSignInAt]);

  if (!authReady) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center text-sm font-semibold text-muted">
        Cargando...
      </div>
    );
  }

  // Clean minimal login view (zero noise)
  if (isSupabaseConfigured && !authedEmail) {
    return (
      <section className="mx-auto flex min-h-[calc(100svh-120px)] max-w-md items-center px-4 py-12">
        <div className="ownet-card w-full rounded-[28px] bg-surface p-7 sm:p-8">
          <div className="flex flex-col items-start gap-3">
            <OwnetLogo variant="horizontal" tone="forest" />
            <div>
              <h1 className="font-display text-2xl font-extrabold text-wise-forest">
                Panel Ownet
              </h1>
              <p className="mt-1 text-xs font-medium text-muted">
                Gestión de galería WebP, comparativas y reseñas
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="admin-email">Correo</Label>
              <Input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                placeholder="ownet.contacto@gmail.com"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="h-12 bg-canvas"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="admin-password">Contraseña</Label>
              <div className="relative">
                <Input
                  id="admin-password"
                  type={showLoginPw ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="h-12 bg-canvas pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPw((v) => !v)}
                  aria-label={
                    showLoginPw ? "Ocultar contraseña" : "Mostrar contraseña"
                  }
                  aria-pressed={showLoginPw}
                  className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-wise-forest/70 transition-colors hover:bg-stone hover:text-wise-forest"
                >
                  {showLoginPw ? (
                    <EyeOff className="size-4" aria-hidden="true" />
                  ) : (
                    <Eye className="size-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {loginError && (
              <p
                role="alert"
                className="rounded-xl border border-alert-border/60 bg-alert-soft px-3 py-2 text-xs font-semibold text-alert"
              >
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-xl bg-wise-bright px-5 py-2.5 text-sm font-bold text-wise-forest transition-colors hover:bg-wise-bright-hover disabled:opacity-60"
            >
              {loginLoading ? "Entrando..." : "Entrar"}
            </button>

            <a
              href="/"
              className="block pt-1 text-center text-xs font-semibold text-muted transition-colors hover:text-wise-forest"
            >
              ← Volver a la web
            </a>
          </form>
        </div>
      </section>
    );
  }

  const tabs: {
    id: AdminTab;
    label: string;
    count?: number;
    badge?: number;
    icon: typeof ImagePlus;
  }[] = [
    { id: "photos", label: "Galería", count: photos.length, icon: ImagePlus },
    { id: "before-after", label: "Antes / Después", count: 3, icon: MoveHorizontal },
    {
      id: "reviews",
      label: "Reseñas",
      count: reviews.length,
      badge: pendingCount > 0 ? pendingCount : undefined,
      icon: MessageSquare,
    },
    { id: "brand", label: "Logos SVG", count: BRAND_SVG_ASSETS.length, icon: Layers },
    { id: "profile", label: "Perfil", icon: UserCog },
  ];

  return (
    <section className="mx-auto max-w-[1320px] px-4 pt-5 pb-28 sm:px-6 sm:pt-8 lg:pb-16">
      {/* Compact Reordered Top Bar */}
      <div className="ownet-card flex flex-col gap-4 rounded-[24px] bg-surface p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-xl font-extrabold tracking-tight text-wise-forest sm:text-2xl">
                Panel Ownet
              </h1>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-wise-bright/45 px-2.5 py-0.5 font-mono text-[10px] font-bold text-wise-forest">
                <span className="size-1.5 rounded-full bg-wise-leaf" aria-hidden="true" />
                {isSupabaseConfigured ? "En línea" : "Local"}
              </span>
            </div>
            <p className="truncate text-xs font-medium text-muted">
              {authedEmail}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setTab("profile")}
            className={cn(
              "inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
              tab === "profile"
                ? "bg-wise-forest text-wise-bright"
                : "bg-stone text-wise-forest hover:bg-stone-deep"
            )}
          >
            <KeyRound className="size-3.5" aria-hidden="true" />
            <span>Perfil</span>
          </button>
          <a
            href="/"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-stone px-3.5 py-1.5 text-xs font-bold text-wise-forest transition-colors hover:bg-stone-deep"
          >
            <ExternalLink className="size-3.5" aria-hidden="true" />
            <span>Ver web</span>
          </a>
          {isSupabaseConfigured && (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full bg-wise-forest px-3.5 py-1.5 text-xs font-bold text-wise-bright transition-colors hover:bg-wise-forest-soft"
            >
              <LogOut className="size-3.5" aria-hidden="true" />
              <span>Salir</span>
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Mobile-First Segmented Navigation */}
      <div
        role="tablist"
        aria-label="Secciones del panel"
        className="mt-4 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]"
      >
        {tabs.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={cn(
                "inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-bold whitespace-nowrap transition-all sm:text-sm",
                active
                  ? "bg-wise-forest text-wise-bright shadow-sm"
                  : "border border-wise-forest/12 bg-surface text-wise-forest hover:bg-stone"
              )}
            >
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              <span>{item.label}</span>
              {typeof item.count === "number" && (
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 font-mono text-[10px] font-bold leading-none",
                    active ? "bg-white/16 text-wise-bright" : "bg-stone text-muted"
                  )}
                >
                  {item.count}
                </span>
              )}
              {item.badge && (
                <span className="rounded-full bg-wise-bright px-1.5 py-0.5 font-mono text-[10px] font-bold leading-none text-wise-forest">
                  +{item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ===================================================================== */}
      {/* TAB 1: GALERÍA (COLLAPSIBLE WEBP UPLOADER + CUSTOM CATEGORY FILTERS)  */}
      {/* ===================================================================== */}
      {tab === "photos" && (
        <div className="mt-5 space-y-5">
          {/* Primary Action & Collapsible Uploader */}
          <div className="ownet-card overflow-hidden rounded-[24px] bg-surface">
            <button
              type="button"
              onClick={() => setUploadPanelOpen((v) => !v)}
              aria-expanded={uploadPanelOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-3 p-4 text-left transition-colors hover:bg-stone/40 sm:p-5"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-wise-bright text-wise-forest">
                  <Upload className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-sm font-extrabold text-wise-forest sm:text-base">
                    Subir fotos nuevas (conversión automática a WebP)
                  </p>
                  <p className="text-xs text-muted">
                    Calidad {quality}% · Máx. {maxDimension} px
                  </p>
                </div>
              </div>
              <ChevronDown
                className={cn(
                  "size-5 shrink-0 text-wise-forest/75 transition-transform duration-200",
                  uploadPanelOpen && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>

            {uploadPanelOpen && (
              <div className="space-y-4 border-t border-stone p-4 sm:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <label className="flex flex-col gap-1.5 text-xs font-bold text-wise-forest">
                    <span>Calidad WebP: {quality}%</span>
                    <input
                      type="range"
                      min={50}
                      max={95}
                      step={1}
                      value={quality}
                      onChange={(e) => setQuality(Number(e.target.value))}
                      className="w-40 accent-wise-forest"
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
                    "flex flex-col items-center justify-center gap-2.5 rounded-[20px] border-2 border-dashed p-6 text-center transition-colors sm:p-8",
                    dragActive
                      ? "border-wise-leaf bg-wise-bright/20"
                      : "border-wise-forest/20 bg-canvas/80"
                  )}
                >
                  <p className="font-display text-sm font-bold text-wise-forest sm:text-base">
                    {compressing
                      ? "Comprimiendo a WebP..."
                      : "Arrastra tus fotos o selecciónalas desde el dispositivo"}
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    className="sr-only"
                    onChange={(e) => {
                      if (e.target.files) processFiles(e.target.files);
                      e.target.value = "";
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-wise-forest px-5 py-2 text-xs font-bold text-wise-bright hover:bg-wise-forest-soft"
                  >
                    <Plus className="size-4" aria-hidden="true" />
                    <span>Elegir fotos</span>
                  </button>
                </div>

                {pendingItems.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <h3 className="font-display text-sm font-extrabold text-wise-forest">
                      Listas para publicar ({pendingItems.length})
                    </h3>
                    <div className="grid gap-4 lg:grid-cols-2">
                      {pendingItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex flex-col gap-3 rounded-[20px] border border-wise-forest/12 bg-canvas p-3.5 sm:flex-row"
                        >
                          <div className="relative aspect-16/10 w-full shrink-0 overflow-hidden rounded-xl bg-stone sm:w-40">
                            <img
                              src={item.result.dataUrl}
                              alt={item.title}
                              className="h-full w-full object-cover"
                            />
                            <span className="absolute top-2 left-2 rounded-full bg-wise-forest/88 px-2 py-0.5 font-mono text-[10px] font-bold text-wise-bright">
                              -{item.result.savingsPct}% WebP
                            </span>
                          </div>

                          <div className="flex flex-1 flex-col justify-between gap-2.5">
                            <div className="space-y-2">
                              <div className="flex items-start justify-between gap-2">
                                <p className="font-mono text-[11px] font-semibold text-muted">
                                  {item.result.originalKb} KB →{" "}
                                  <span className="font-bold text-wise-forest">
                                    {item.result.webpKb} KB
                                  </span>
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
                                placeholder="Título descriptivo"
                                className="h-9 text-xs font-semibold"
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

                            <div className="flex flex-wrap items-center gap-1.5">
                              <button
                                type="button"
                                disabled={item.uploading}
                                onClick={() => handlePublishItem(item)}
                                className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full bg-wise-bright px-3.5 py-1 text-xs font-bold text-wise-forest hover:bg-wise-bright-hover disabled:opacity-60"
                              >
                                <CheckCircle2 className="size-3.5" aria-hidden="true" />
                                <span>
                                  {item.uploading ? "Subiendo..." : "Publicar"}
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  recompressItem(item.id, quality, maxDimension)
                                }
                                className="cursor-pointer rounded-full bg-stone px-3 py-1 text-[11px] font-semibold text-wise-forest hover:bg-stone-deep"
                              >
                                {quality}%
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDownloadWebP(item)}
                                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-stone px-3 py-1 text-[11px] font-semibold text-wise-forest hover:bg-stone-deep"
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
            )}
          </div>

          {photoMessage && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-2xl border border-wise-forest/12 bg-wise-bright/35 px-4 py-3 text-xs font-semibold text-wise-forest"
            >
              {photoMessage}
            </div>
          )}

          {/* Custom Category & Search Filter Bar */}
          <div className="ownet-card space-y-3 rounded-[22px] bg-surface p-4">
            <div className="flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]">
              <button
                type="button"
                onClick={() => setPhotoCategoryFilter("all")}
                className={cn(
                  "shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                  photoCategoryFilter === "all"
                    ? "bg-wise-forest text-wise-bright"
                    : "bg-stone text-wise-forest hover:bg-stone-deep"
                )}
              >
                Todas ({photos.length})
              </button>
              {dict.servicesSection.items.map((srv) => {
                const count = photos.filter((p) => p.service_id === srv.id).length;
                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => setPhotoCategoryFilter(srv.id)}
                    className={cn(
                      "shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                      photoCategoryFilter === srv.id
                        ? "bg-wise-forest text-wise-bright"
                        : "bg-stone text-wise-forest hover:bg-stone-deep"
                    )}
                  >
                    {SHORT_SERVICE_LABELS[srv.id]} ({count})
                  </button>
                );
              })}
            </div>

            <div className="grid gap-2.5 sm:grid-cols-3">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <Input
                  type="search"
                  placeholder="Buscar por título o pueblo..."
                  value={photoSearch}
                  onChange={(e) => setPhotoSearch(e.target.value)}
                  className="h-10 bg-canvas pl-9 text-xs"
                />
              </div>

              <Select
                value={photoVisibilityFilter}
                onValueChange={(val) => {
                  if (val)
                    setPhotoVisibilityFilter(val as "all" | "visible" | "hidden");
                }}
                items={[
                  { value: "all", label: "Visibilidad: Todas" },
                  { value: "visible", label: "Solo visibles" },
                  { value: "hidden", label: "Solo ocultas" },
                ]}
              >
                <SelectTrigger className="h-10 bg-canvas text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Visibilidad: Todas</SelectItem>
                  <SelectItem value="visible">Solo visibles</SelectItem>
                  <SelectItem value="hidden">Solo ocultas</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={photoTownFilter}
                onValueChange={(val) => {
                  if (val) setPhotoTownFilter(String(val));
                }}
                items={[
                  { value: "all", label: "Todas las poblaciones" },
                  ...COVERAGE_ZONES.map((z) => ({ value: z.name, label: z.name })),
                ]}
              >
                <SelectTrigger className="h-10 bg-canvas text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas las poblaciones</SelectItem>
                  {COVERAGE_ZONES.map((z) => (
                    <SelectItem key={z.slug} value={z.name}>
                      {z.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {hasPhotoFilters && (
              <div className="flex items-center justify-between text-xs font-medium text-muted">
                <span>
                  Mostrando {filteredPhotos.length} de {photos.length} fotos
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setPhotoCategoryFilter("all");
                    setPhotoVisibilityFilter("all");
                    setPhotoTownFilter("all");
                    setPhotoSearch("");
                  }}
                  className="cursor-pointer font-bold text-wise-forest hover:underline"
                >
                  Limpiar filtros
                </button>
              </div>
            )}
          </div>

          {/* Photo Cards Grid */}
          {filteredPhotos.length === 0 ? (
            <div className="ownet-card rounded-[22px] bg-surface p-8 text-center text-sm text-muted">
              No hay fotos que coincidan con los filtros.
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPhotos.map((photo) => {
                const isEditing = editingPhotoId === photo.id;
                const isConfirmingDelete = confirmDeletePhotoId === photo.id;
                const srvTitle =
                  dict.servicesSection.items.find((s) => s.id === photo.service_id)
                    ?.title ?? photo.service_id;

                return (
                  <div
                    key={photo.id}
                    className={cn(
                      "ownet-card flex flex-col overflow-hidden rounded-[22px] bg-surface",
                      !photo.published && !isEditing && "opacity-70"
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
                                  if (val)
                                    setEditPhotoService(String(val) as ServiceId);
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
                            {editPhotoSaving ? "Guardando..." : "Guardar"}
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
                              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-wise-bright/55 px-3 py-1.5 text-xs font-bold text-wise-forest hover:bg-wise-bright"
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
                                className="cursor-pointer rounded-full bg-alert px-3 py-1.5 text-xs font-bold text-white hover:bg-alert-hover"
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
                              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-alert-border/45 bg-alert-soft px-3 py-1.5 text-xs font-semibold text-alert hover:bg-alert-border/25"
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
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: ANTES / DESPUÉS (CUSTOM CASE & STATUS FILTERS)                 */}
      {/* ===================================================================== */}
      {tab === "before-after" && (
        <div className="mt-5 space-y-5">
          {/* Custom Filter Bar */}
          <div className="ownet-card flex flex-col gap-3 rounded-[22px] bg-surface p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] lg:pb-0">
              <button
                type="button"
                onClick={() => setBaFilterCase("all")}
                className={cn(
                  "shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                  baFilterCase === "all"
                    ? "bg-wise-forest text-wise-bright"
                    : "bg-stone text-wise-forest hover:bg-stone-deep"
                )}
              >
                Todos (3)
              </button>
              {dict.beforeAfterSection.cases.map((baCase) => (
                <button
                  key={baCase.id}
                  type="button"
                  onClick={() => setBaFilterCase(baCase.id)}
                  className={cn(
                    "shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                    baFilterCase === baCase.id
                      ? "bg-wise-forest text-wise-bright"
                      : "bg-stone text-wise-forest hover:bg-stone-deep"
                  )}
                >
                  {baCase.tabLabel}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Select
                value={baFilterStatus}
                onValueChange={(val) => {
                  if (val)
                    setBaFilterStatus(val as "all" | "custom" | "default");
                }}
                items={[
                  { value: "all", label: "Estado: Todos" },
                  { value: "custom", label: "Personalizados" },
                  { value: "default", label: "Originales" },
                ]}
              >
                <SelectTrigger className="h-9 min-w-[160px] bg-canvas text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Estado: Todos</SelectItem>
                  <SelectItem value="custom">Personalizados</SelectItem>
                  <SelectItem value="default">Originales</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {baMessage && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-2xl border border-wise-forest/12 bg-wise-bright/35 px-4 py-3 text-xs font-semibold text-wise-forest"
            >
              {baMessage}
            </div>
          )}

          {filteredBaCases.length === 0 ? (
            <div className="ownet-card rounded-[22px] bg-surface p-8 text-center text-sm text-muted">
              No hay casos que coincidan con este filtro.
            </div>
          ) : (
            <div className="space-y-5">
              {filteredBaCases.map((baCase) => {
                const record =
                  baMedia[baCase.id] ?? DEFAULT_BEFORE_AFTER_MEDIA[baCase.id];
                const isCustomized =
                  record.before_image_url !==
                    DEFAULT_BEFORE_AFTER_MEDIA[baCase.id].before_image_url ||
                  record.after_image_url !==
                    DEFAULT_BEFORE_AFTER_MEDIA[baCase.id].after_image_url;

                return (
                  <div
                    key={baCase.id}
                    className="ownet-card space-y-5 rounded-[24px] bg-surface p-4 sm:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone pb-3.5">
                      <div>
                        <span className="rounded-full bg-wise-bright/55 px-2.5 py-0.5 font-mono text-[10px] font-bold text-wise-forest uppercase">
                          {isCustomized ? "Personalizado" : "Original"}
                        </span>
                        <h3 className="mt-1 font-display text-base font-extrabold text-wise-forest sm:text-lg">
                          {baCase.tabLabel} · {baCase.locationTag}
                        </h3>
                      </div>

                      {isCustomized && (
                        <button
                          type="button"
                          disabled={baBusyKey === `${baCase.id}-reset`}
                          onClick={() => handleBaResetCase(baCase.id)}
                          className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full bg-stone px-3.5 py-1.5 text-xs font-bold text-wise-forest hover:bg-stone-deep disabled:opacity-60"
                        >
                          <RotateCcw className="size-3.5" aria-hidden="true" />
                          <span>Restaurar originales</span>
                        </button>
                      )}
                    </div>

                    <div className="grid items-start gap-5 lg:grid-cols-12">
                      <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-6">
                        <div className="space-y-2.5 rounded-2xl border border-wise-forest/12 bg-canvas p-3">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[11px] font-bold text-wise-forest uppercase">
                              Foto ANTES
                            </span>
                            {baBusyKey === `${baCase.id}-before` && (
                              <span className="text-[11px] font-semibold text-wise-leaf">
                                Subiendo...
                              </span>
                            )}
                          </div>
                          <div className="aspect-16/10 overflow-hidden rounded-xl bg-stone">
                            <img
                              src={record.before_image_url}
                              alt={`Antes — ${baCase.tabLabel}`}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="space-y-1">
                            <Label
                              htmlFor={`ba-${baCase.id}-before`}
                              className="text-[11px]"
                            >
                              Cambiar ANTES → WebP
                            </Label>
                            <Input
                              id={`ba-${baCase.id}-before`}
                              type="file"
                              accept="image/*"
                              disabled={Boolean(baBusyKey)}
                              onChange={(e) => {
                                handleBaImageUpload(
                                  baCase.id,
                                  "before",
                                  e.target.files?.[0]
                                );
                                e.target.value = "";
                              }}
                              className="h-auto bg-surface px-2.5 py-2 text-[11px]"
                            />
                          </div>
                        </div>

                        <div className="space-y-2.5 rounded-2xl border border-wise-forest/12 bg-canvas p-3">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[11px] font-bold text-wise-forest uppercase">
                              Foto DESPUÉS
                            </span>
                            {baBusyKey === `${baCase.id}-after` && (
                              <span className="text-[11px] font-semibold text-wise-leaf">
                                Subiendo...
                              </span>
                            )}
                          </div>
                          <div className="aspect-16/10 overflow-hidden rounded-xl bg-stone">
                            <img
                              src={record.after_image_url}
                              alt={`Después — ${baCase.tabLabel}`}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="space-y-1">
                            <Label
                              htmlFor={`ba-${baCase.id}-after`}
                              className="text-[11px]"
                            >
                              Cambiar DESPUÉS → WebP
                            </Label>
                            <Input
                              id={`ba-${baCase.id}-after`}
                              type="file"
                              accept="image/*"
                              disabled={Boolean(baBusyKey)}
                              onChange={(e) => {
                                handleBaImageUpload(
                                  baCase.id,
                                  "after",
                                  e.target.files?.[0]
                                );
                                e.target.value = "";
                              }}
                              className="h-auto bg-surface px-2.5 py-2 text-[11px]"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2 lg:col-span-6">
                        <p className="font-mono text-[11px] font-bold text-muted uppercase">
                          Vista previa interactiva
                        </p>
                        <BeforeAfterSlider
                          key={`${baCase.id}-${record.updated_at}`}
                          beforeImg={record.before_image_url}
                          afterImg={record.after_image_url}
                          beforeAlt={baCase.beforeAlt}
                          afterAlt={baCase.afterAlt}
                          beforeLabel={baCase.beforeLabel}
                          afterLabel={baCase.afterLabel}
                          ariaLabel={`Vista previa ${baCase.tabLabel}`}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: RESEÑAS (STATUS + SOURCE + SERVICE + SEARCH FILTERS)           */}
      {/* ===================================================================== */}
      {tab === "reviews" && (
        <div className="mt-5 space-y-5">
          {/* Custom Filter Bar */}
          <div className="ownet-card space-y-3 rounded-[22px] bg-surface p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] sm:pb-0">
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
                      "shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                      reviewFilter === f.id
                        ? "bg-wise-forest text-wise-bright"
                        : "bg-stone text-wise-forest hover:bg-stone-deep"
                    )}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowGoogleForm((o) => !o)}
                className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-wise-bright px-4 py-1.5 text-xs font-bold text-wise-forest hover:bg-wise-bright-hover"
              >
                <Plus className="size-4" aria-hidden="true" />
                <span>Añadir reseña Google</span>
              </button>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-3">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <Input
                  type="search"
                  placeholder="Buscar autor, texto o pueblo..."
                  value={reviewSearch}
                  onChange={(e) => setReviewSearch(e.target.value)}
                  className="h-10 bg-canvas pl-9 text-xs"
                />
              </div>

              <Select
                value={reviewSourceFilter}
                onValueChange={(val) => {
                  if (val) setReviewSourceFilter(val as "all" | "google" | "web");
                }}
                items={[
                  { value: "all", label: "Origen: Todos" },
                  { value: "google", label: "Google Maps" },
                  { value: "web", label: "Web" },
                ]}
              >
                <SelectTrigger className="h-10 bg-canvas text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Origen: Todos</SelectItem>
                  <SelectItem value="google">Google Maps</SelectItem>
                  <SelectItem value="web">Web</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={reviewServiceFilter}
                onValueChange={(val) => {
                  if (val) setReviewServiceFilter(String(val));
                }}
                items={[
                  { value: "all", label: "Todos los servicios" },
                  ...dict.servicesSection.items.map((srv) => ({
                    value: srv.title,
                    label: srv.title,
                  })),
                ]}
              >
                <SelectTrigger className="h-10 bg-canvas text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los servicios</SelectItem>
                  {dict.servicesSection.items.map((srv) => (
                    <SelectItem key={srv.id} value={srv.title}>
                      {srv.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {hasReviewFilters && (
              <div className="flex items-center justify-between text-xs font-medium text-muted">
                <span>
                  Mostrando {filteredReviews.length} de {reviews.length} reseñas
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setReviewFilter("all");
                    setReviewSourceFilter("all");
                    setReviewServiceFilter("all");
                    setReviewSearch("");
                  }}
                  className="cursor-pointer font-bold text-wise-forest hover:underline"
                >
                  Limpiar filtros
                </button>
              </div>
            )}
          </div>

          {reviewMessage && (
            <div
              role="status"
              className="rounded-2xl border border-wise-forest/12 bg-wise-bright/35 px-4 py-3 text-xs font-semibold text-wise-forest"
            >
              {reviewMessage}
            </div>
          )}

          {showGoogleForm && (
            <form
              onSubmit={handleAddGoogleReview}
              className="ownet-card space-y-3.5 rounded-[24px] bg-surface p-5 sm:p-6"
            >
              <h3 className="font-display text-base font-extrabold text-wise-forest">
                Añadir reseña real de Google Maps
              </h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Input
                  type="text"
                  required
                  placeholder="Nombre del cliente"
                  value={gName}
                  onChange={(e) => setGName(e.target.value)}
                  className="h-10 bg-canvas text-xs font-semibold"
                />
                <Select
                  value={gTown}
                  onValueChange={(val) => {
                    if (val) setGTown(String(val));
                  }}
                  items={COVERAGE_ZONES.map((z) => ({ value: z.name, label: z.name }))}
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
                placeholder="Resumen corto opcional"
                value={gHighlight}
                onChange={(e) => setGHighlight(e.target.value)}
                className="h-10 bg-canvas text-xs font-semibold"
              />
              <Textarea
                required
                rows={3}
                placeholder="Texto exacto de la reseña..."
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
                  Publicar
                </button>
              </div>
            </form>
          )}

          {/* Reviews List */}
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
                    className="ownet-card rounded-[22px] bg-surface p-4 sm:p-5"
                  >
                    {isEditing ? (
                      <div className="space-y-3">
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
                            {editRevSaving ? "Guardando..." : "Guardar"}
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
                                  ? "border border-wise-moss/25 bg-[#E2ECE6] text-wise-forest"
                                  : "bg-stone text-wise-forest"
                              )}
                            >
                              {rev.source === "google" ? "Google" : "Web"}
                            </span>
                            <span
                              className={cn(
                                "rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase",
                                rev.status === "approved"
                                  ? "bg-wise-bright/60 text-wise-forest"
                                  : rev.status === "pending"
                                    ? "border border-wise-moss/25 bg-[#DCE8E1] text-wise-forest"
                                    : "border border-alert-border/45 bg-alert-soft text-alert"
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
                                className="cursor-pointer rounded-full bg-alert px-3.5 py-2 text-xs font-bold text-white hover:bg-alert-hover"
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
                              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-alert-border/45 bg-alert-soft px-3.5 py-2 text-xs font-bold text-alert hover:bg-alert-border/25"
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
      {/* TAB 4: LOGOS SVG (CUSTOM FORMAT & TONE FILTERS)                       */}
      {/* ===================================================================== */}
      {tab === "brand" && (
        <div className="mt-5 space-y-5">
          <div className="ownet-card flex flex-col gap-3 rounded-[22px] bg-surface p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] lg:pb-0">
              {(
                [
                  { id: "all", label: `Todos (${BRAND_SVG_ASSETS.length})` },
                  { id: "icon", label: "Solo isotipo" },
                  { id: "vertical", label: "Vertical" },
                  { id: "horizontal", label: "Horizontal" },
                  { id: "social", label: "Redes y Web" },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setBrandFormatFilter(f.id)}
                  className={cn(
                    "shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                    brandFormatFilter === f.id
                      ? "bg-wise-forest text-wise-bright"
                      : "bg-stone text-wise-forest hover:bg-stone-deep"
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Select
                value={brandToneFilter}
                onValueChange={(val) => {
                  if (val)
                    setBrandToneFilter(val as "all" | BrandSvgAsset["tone"]);
                }}
                items={[
                  { value: "all", label: "Color: Todos" },
                  { value: "forest", label: "Verde #163300" },
                  { value: "white", label: "Blanco #FFFFFF" },
                ]}
              >
                <SelectTrigger className="h-9 min-w-[160px] bg-canvas text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Color: Todos</SelectItem>
                  <SelectItem value="forest">Verde #163300</SelectItem>
                  <SelectItem value="white">Blanco #FFFFFF</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredBrands.map((asset) => (
              <div
                key={asset.file}
                className="ownet-card flex flex-col overflow-hidden rounded-[22px] bg-surface"
              >
                <div
                  className={cn(
                    "flex h-44 items-center justify-center p-6",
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
                      <span>SVG</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 5: PERFIL (VER Y CAMBIAR CONTRASEÑA DE ACCESO)                    */}
      {/* ===================================================================== */}
      {tab === "profile" && (
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          {/* Account Info + View Current Password */}
          <div className="ownet-card space-y-5 rounded-[24px] bg-surface p-5 sm:p-6 lg:col-span-5">
            <div className="flex items-center gap-3 border-b border-stone pb-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-wise-forest text-wise-bright">
                <UserCog className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-lg font-extrabold text-wise-forest">
                  Cuenta administrador
                </h2>
                <p className="text-xs text-muted">Acceso al panel de gestión</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <Label>Correo de acceso</Label>
                <p className="rounded-xl border border-wise-forest/12 bg-canvas px-3.5 py-2.5 font-mono text-xs font-semibold text-wise-forest">
                  {authedEmail}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label>Rol</Label>
                  <p className="rounded-xl border border-wise-forest/12 bg-canvas px-3 py-2 text-xs font-bold text-wise-forest">
                    Administrador
                  </p>
                </div>
                <div className="space-y-1">
                  <Label>Último acceso</Label>
                  <p className="truncate rounded-xl border border-wise-forest/12 bg-canvas px-3 py-2 text-xs font-medium text-muted">
                    {formattedLastSignIn}
                  </p>
                </div>
              </div>

              <div className="space-y-1.5 border-t border-stone pt-4">
                <Label htmlFor="profile-current-pw">Contraseña actual</Label>
                <div className="relative">
                  <Input
                    id="profile-current-pw"
                    readOnly
                    type={showCurrentPw && sessionPasswordPlain ? "text" : "password"}
                    value={sessionPasswordPlain ?? "••••••••••••"}
                    className="h-11 bg-canvas pr-11 font-mono text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPw((v) => !v)}
                    aria-label={
                      showCurrentPw ? "Ocultar contraseña" : "Ver contraseña"
                    }
                    aria-pressed={showCurrentPw}
                    className="absolute top-1/2 right-1.5 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-wise-forest/75 transition-colors hover:bg-stone hover:text-wise-forest"
                  >
                    {showCurrentPw ? (
                      <EyeOff className="size-4" aria-hidden="true" />
                    ) : (
                      <Eye className="size-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {showCurrentPw && !sessionPasswordPlain && (
                  <p className="rounded-xl border border-wise-moss/25 bg-[#E2ECE6] px-3 py-2 text-[11px] leading-snug font-medium text-wise-forest">
                    Por seguridad la contraseña guardada está cifrada. Define una nueva a la derecha para actualizarla y poder verla en esta sesión.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Change Password Form */}
          <div className="ownet-card rounded-[24px] bg-surface p-5 sm:p-6 lg:col-span-7">
            <div className="flex items-center gap-3 border-b border-stone pb-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-wise-bright text-wise-forest">
                <KeyRound className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-lg font-extrabold text-wise-forest">
                  Cambiar contraseña
                </h2>
                <p className="text-xs text-muted">Mínimo 8 caracteres</p>
              </div>
            </div>

            <form onSubmit={handleUpdatePassword} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="profile-new-pw">Nueva contraseña</Label>
                  <div className="relative">
                    <Input
                      id="profile-new-pw"
                      type={showNewPw ? "text" : "password"}
                      required
                      minLength={8}
                      autoComplete="new-password"
                      placeholder="Mín. 8 caracteres"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="h-12 bg-canvas pr-11"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPw((v) => !v)}
                      aria-label={
                        showNewPw ? "Ocultar contraseña" : "Mostrar contraseña"
                      }
                      aria-pressed={showNewPw}
                      className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-wise-forest/75 transition-colors hover:bg-stone hover:text-wise-forest"
                    >
                      {showNewPw ? (
                        <EyeOff className="size-4" aria-hidden="true" />
                      ) : (
                        <Eye className="size-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="profile-confirm-pw">
                    Confirmar nueva contraseña
                  </Label>
                  <div className="relative">
                    <Input
                      id="profile-confirm-pw"
                      type={showConfirmPw ? "text" : "password"}
                      required
                      minLength={8}
                      autoComplete="new-password"
                      placeholder="Repite la contraseña"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="h-12 bg-canvas pr-11"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPw((v) => !v)}
                      aria-label={
                        showConfirmPw
                          ? "Ocultar contraseña"
                          : "Mostrar contraseña"
                      }
                      aria-pressed={showConfirmPw}
                      className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-wise-forest/75 transition-colors hover:bg-stone hover:text-wise-forest"
                    >
                      {showConfirmPw ? (
                        <EyeOff className="size-4" aria-hidden="true" />
                      ) : (
                        <Eye className="size-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {pwFeedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={cn(
                    "rounded-2xl px-4 py-3 text-xs font-semibold",
                    pwFeedback.type === "success"
                      ? "border border-wise-forest/15 bg-wise-bright/40 text-wise-forest"
                      : "border border-alert-border/55 bg-alert-soft text-alert"
                  )}
                >
                  {pwFeedback.text}
                </div>
              )}

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  disabled={pwSaving}
                  className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-wise-bright px-6 py-2.5 text-sm font-bold text-wise-forest shadow-xs transition-colors hover:bg-wise-bright-hover disabled:opacity-60 sm:w-auto"
                >
                  <KeyRound className="size-4" aria-hidden="true" />
                  <span>
                    {pwSaving ? "Guardando..." : "Guardar nueva contraseña"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
