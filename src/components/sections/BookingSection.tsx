import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck2,
  Check,
  CheckCircle2,
  Clock,
  Info,
  Mail,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
  ShieldCheck,
} from "lucide-react";
import {
  BUSINESS,
  COVERAGE_ZONES,
  isZoneFinDeObraOnly,
  type ServiceId,
} from "@/data/business";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { InstagramIcon } from "@/components/ui/logo";
import {
  OWNET_DRAFT_KEY,
  emitOwnetStatus,
} from "@/components/ui/status-feedback";
import { getUiStrings } from "@/i18n/ui-strings";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";

interface PrefillPayload {
  serviceId?: ServiceId;
  serviceTitle?: string;
  town?: string;
  frequencyLabel?: string;
  hours?: number;
  step?: 1 | 2 | 3;
}

function formatSpanishPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  const local =
    digits.startsWith("34") && digits.length >= 11 ? digits.slice(2) : digits;
  if (local.length < 9) return null;
  if (local.length === 9) {
    return `${local.slice(0, 3)} ${local.slice(3, 5)} ${local.slice(5, 7)} ${local.slice(7, 9)}`;
  }
  return `+${digits}`;
}

export function BookingSection({
  dict,
  defaultServiceId = "turisticos",
  defaultTown = "L'Escala",
}: {
  dict: Dictionary;
  defaultServiceId?: ServiceId;
  defaultTown?: string;
}) {
  const ui = getUiStrings(dict.locale).booking;
  const idPrefix = useId();
  const formRef = useRef<HTMLFormElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const phoneInputRef = useRef<HTMLInputElement | null>(null);
  const hydratedRef = useRef(false);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedService, setSelectedService] =
    useState<ServiceId>(defaultServiceId);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [town, setTown] = useState(defaultTown);
  const [date, setDate] = useState("");
  const [frequency, setFrequency] = useState(
    dict.bookingSection.form.frequencies[0]?.value ?? ""
  );
  const [size, setSize] = useState(
    dict.bookingSection.form.sizes[1]?.value ?? ""
  );
  const [notesChips, setNotesChips] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "fallback"
  >("idle");

  const todayIso = useMemo(() => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }, []);

  const currentServiceTitle =
    dict.servicesSection.items.find((s) => s.id === selectedService)?.title ??
    selectedService;

  const formattedPhone = useMemo(() => formatSpanishPhone(phone), [phone]);

  // Restore saved Zeigarnik draft on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(OWNET_DRAFT_KEY);
      if (raw) {
        const draft = JSON.parse(raw);
        if (draft && draft.hasProgress) {
          if (draft.selectedService) setSelectedService(draft.selectedService);
          if (draft.town) setTown(draft.town);
          if (draft.frequency) setFrequency(draft.frequency);
          if (draft.size) setSize(draft.size);
          if (draft.date) setDate(draft.date);
          if (Array.isArray(draft.notesChips)) setNotesChips(draft.notesChips);
          if (typeof draft.message === "string") setMessage(draft.message);
          if (typeof draft.name === "string") setName(draft.name);
          if (typeof draft.email === "string") setEmail(draft.email);
          if (typeof draft.phone === "string") setPhone(draft.phone);
          if (draft.step === 1 || draft.step === 2 || draft.step === 3) {
            setStep(draft.step);
          }
        }
      }
    } catch {
      // ignore storage errors
    } finally {
      hydratedRef.current = true;
    }
  }, []);

  // Auto-save draft whenever user progresses or edits fields
  useEffect(() => {
    if (!hydratedRef.current) return;
    if (status === "success" || status === "fallback") return;

    const hasProgress =
      step > 1 ||
      Boolean(name.trim()) ||
      Boolean(email.trim()) ||
      Boolean(phone.trim()) ||
      Boolean(date) ||
      notesChips.length > 0 ||
      Boolean(message.trim()) ||
      selectedService !== defaultServiceId ||
      town !== defaultTown;

    try {
      if (hasProgress) {
        window.localStorage.setItem(
          OWNET_DRAFT_KEY,
          JSON.stringify({
            hasProgress: true,
            step,
            selectedService,
            serviceTitle: currentServiceTitle,
            town,
            frequency,
            size,
            date,
            notesChips,
            message,
            name,
            email,
            phone,
          })
        );
      } else {
        window.localStorage.removeItem(OWNET_DRAFT_KEY);
      }
      window.dispatchEvent(new Event("ownet:draft-change"));
    } catch {
      // ignore storage errors
    }
  }, [
    step,
    selectedService,
    currentServiceTitle,
    town,
    frequency,
    size,
    date,
    notesChips,
    message,
    name,
    email,
    phone,
    status,
    defaultServiceId,
    defaultTown,
  ]);

  // Listen to external prefill triggers (Hero, Services, Zones map)
  useEffect(() => {
    const onPrefill = (event: Event) => {
      const custom = event as CustomEvent<PrefillPayload>;
      const data = custom.detail;
      if (!data) return;
      setStatus("idle");
      if (data.serviceId) setSelectedService(data.serviceId);
      if (data.town) setTown(data.town);
      if (data.hours) {
        setMessage((prev) =>
          prev
            ? prev
            : `${data.frequencyLabel ? `${data.frequencyLabel} · ` : ""}~${data.hours}h`
        );
      }
      if (data.step === 1 || data.step === 2 || data.step === 3) {
        setStep(data.step);
      }
    };

    window.addEventListener("ownet:prefill-booking", onPrefill);
    return () => window.removeEventListener("ownet:prefill-booking", onPrefill);
  }, []);

  const showZoneWarning =
    isZoneFinDeObraOnly(town) && selectedService !== "fin-de-obra";

  const toggleChip = (chip: string) => {
    setNotesChips((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip]
    );
  };

  const handleReset = () => {
    const snapshot = {
      step,
      selectedService,
      town,
      frequency,
      size,
      date,
      notesChips,
      message,
      name,
      email,
      phone,
    };
    setStep(1);
    setSelectedService(defaultServiceId);
    setTown(defaultTown);
    setFrequency(dict.bookingSection.form.frequencies[0]?.value ?? "");
    setSize(dict.bookingSection.form.sizes[1]?.value ?? "");
    setDate("");
    setNotesChips([]);
    setMessage("");
    setName("");
    setEmail("");
    setPhone("");
    setErrors({});
    setTouched({});
    setStatus("idle");

    try {
      window.localStorage.removeItem(OWNET_DRAFT_KEY);
      window.dispatchEvent(new Event("ownet:draft-change"));
    } catch {
      // ignore
    }

    emitOwnetStatus({
      message: ui.resetToast,
      tone: "info",
      undoLabel: ui.undoBtn,
      duration: 5000,
      onUndo: () => {
        setStep(snapshot.step);
        setSelectedService(snapshot.selectedService);
        setTown(snapshot.town);
        setFrequency(snapshot.frequency);
        setSize(snapshot.size);
        setDate(snapshot.date);
        setNotesChips(snapshot.notesChips);
        setMessage(snapshot.message);
        setName(snapshot.name);
        setEmail(snapshot.email);
        setPhone(snapshot.phone);
      },
    });
  };

  const validateField = (
    field: "name" | "email" | "phone",
    val: string
  ): string => {
    const trimmed = val.trim();
    if (!trimmed) return dict.bookingSection.form.validationRequired;
    if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return dict.bookingSection.form.validationEmail;
    }
    return "";
  };

  const handleBlur = (field: "name" | "email" | "phone", val: string) => {
    if (!touched[field]) return;
    const err = validateField(field, val);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const combinedDetails = [
    notesChips.length > 0 ? `${ui.detailsTagPrefix}: ${notesChips.join(", ")}` : "",
    message.trim(),
  ]
    .filter(Boolean)
    .join(" — ");

  const buildSummaryBody = () =>
    [
      `Servicio: ${currentServiceTitle}`,
      `Nombre: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Teléfono: ${formattedPhone ?? phone.trim()}`,
      `Población / Zona: ${town.trim() || "L'Escala"}`,
      `Frecuencia: ${frequency}`,
      `Tamaño: ${size}`,
      date ? `Fecha preferida: ${date}` : "",
      combinedDetails ? `Detalles: ${combinedDetails}` : "",
    ]
      .filter(Boolean)
      .join("\n");

  const mailtoHref = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
    `Solicitud Ownet — ${currentServiceTitle} (${town || "L'Escala"})`
  )}&body=${encodeURIComponent(buildSummaryBody())}`;

  const whatsappHref = `${BUSINESS.whatsappHref}?text=${encodeURIComponent(
    `Hola Ownet, me gustaría pedir una visita / presupuesto:\n\n${buildSummaryBody()}`
  )}`;

  const clearDraftStorage = () => {
    try {
      window.localStorage.removeItem(OWNET_DRAFT_KEY);
      window.dispatchEvent(new Event("ownet:draft-change"));
    } catch {
      // ignore
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot) return;

    const nameErr = validateField("name", name);
    const emailErr = validateField("email", email);
    const phoneErr = validateField("phone", phone);

    setErrors({ name: nameErr, email: emailErr, phone: phoneErr });
    setTouched({ name: true, email: true, phone: true });

    if (nameErr || emailErr || phoneErr) {
      setStep(3);
      if (nameErr) nameInputRef.current?.focus();
      else if (emailErr) emailInputRef.current?.focus();
      else if (phoneErr) phoneInputRef.current?.focus();
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch(BUSINESS.formSubmitEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `Nueva Solicitud Web Ownet — ${currentServiceTitle} (${town || "L'Escala"})`,
          _template: "table",
          _captcha: "false",
          servicio: currentServiceTitle,
          nombre: name.trim(),
          email: email.trim(),
          telefono: formattedPhone ?? phone.trim(),
          poblacion: town.trim() || "L'Escala",
          fecha_preferida: date || "Flexible",
          frecuencia: frequency,
          tamano_espacio: size,
          mensaje: combinedDetails || "Sin notas adicionales",
        }),
      });

      if (response.ok) {
        setStatus("success");
        clearDraftStorage();
        emitOwnetStatus({
          message: ui.submittedToast,
          tone: "ok",
        });
      } else {
        setStatus("fallback");
        clearDraftStorage();
        emitOwnetStatus({
          message: ui.fallbackToast,
          tone: "info",
        });
      }
    } catch {
      setStatus("fallback");
      clearDraftStorage();
      emitOwnetStatus({
        message: ui.offlineToast,
        tone: "info",
      });
    }
  };

  const progressPct = step === 1 ? 33 : step === 2 ? 66 : 100;

  return (
    <section
      id="reservar"
      className="border-t border-border-subtle bg-stone/75 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT 5 COLS: Sticky Intro + Direct Contact + Guarantee */}
          <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-wise-bright/50 px-3.5 py-1.5 text-xs font-bold text-wise-forest">
                <CalendarCheck2 className="size-3.5" aria-hidden="true" />
                <span>{dict.bookingSection.eyebrow}</span>
              </span>

              <h2
                id={`${idPrefix}-heading`}
                className="font-display text-3xl leading-tight font-extrabold tracking-tight text-wise-forest sm:text-4xl"
              >
                {dict.bookingSection.title}
              </h2>

              <p className="text-base leading-relaxed text-muted">
                {dict.bookingSection.subtitle}
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={`mailto:${BUSINESS.email}`}
                className="ownet-card flex items-center justify-between gap-3 rounded-2xl bg-surface p-4 transition-transform hover:-translate-y-0.5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-wise-bright/45 text-wise-forest">
                    <Mail className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-muted">
                      {dict.bookingSection.directEmailLabel}
                    </p>
                    <p className="truncate text-sm font-bold text-wise-forest">
                      {BUSINESS.email}
                    </p>
                  </div>
                </div>
                <Send
                  className="size-4 shrink-0 text-wise-forest/75"
                  aria-hidden="true"
                />
              </a>

              <a
                href={BUSINESS.phoneHref}
                className="ownet-card flex items-center justify-between gap-3 rounded-2xl bg-surface p-4 transition-transform hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-wise-bright/45 text-wise-forest">
                    <Phone className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-muted">
                      {dict.bookingSection.directPhoneLabel}
                    </p>
                    <p className="tabular-nums text-sm font-bold text-wise-forest">
                      {BUSINESS.phoneDisplay}
                    </p>
                  </div>
                </div>
                <span className="tabular-nums inline-flex items-center gap-1 rounded-full bg-stone px-2.5 py-1 text-[11px] font-bold text-wise-forest">
                  <Clock className="size-3 text-wise-forest" aria-hidden="true" />
                  {BUSINESS.hoursDisplay}
                </span>
              </a>

              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ownet-card flex items-center justify-between gap-3 rounded-2xl bg-surface p-4 transition-transform hover:-translate-y-0.5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-wise-bright/45 text-wise-forest">
                    <InstagramIcon className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-muted">
                      {dict.social.instagramLabel}
                    </p>
                    <p className="truncate text-sm font-bold text-wise-forest">
                      {BUSINESS.instagramHandle}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-stone px-2.5 py-1 text-[11px] font-bold text-wise-forest">
                  Instagram
                </span>
              </a>
            </div>

            <div className="rounded-[26px] bg-wise-forest p-6 text-white shadow-lg">
              <div className="flex items-center gap-2">
                <ShieldCheck
                  className="size-5 text-wise-bright"
                  aria-hidden="true"
                />
                <h3 className="font-display text-lg font-extrabold text-white">
                  {dict.bookingSection.guaranteeTitle}
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-white/90" role="list">
                {dict.bookingSection.guaranteePoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-wise-bright"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT 7 COLS: 3-Step Connected Wizard Card */}
          <div className="ownet-card rounded-[30px] bg-surface p-5 sm:p-8 lg:col-span-7">
            {status === "success" || status === "fallback" ? (
              <div className="space-y-6 py-2" role="status" aria-live="polite">
                <div
                  className={cn(
                    "rounded-[24px] p-6 text-wise-forest",
                    status === "success"
                      ? "bg-wise-bright/38"
                      : "border border-wise-moss/25 bg-[#e2ece6]"
                  )}
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="size-6 shrink-0 text-wise-forest"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-xl font-extrabold sm:text-2xl">
                      {status === "success"
                        ? dict.bookingSection.form.successTitle
                        : dict.bookingSection.form.errorTitle}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-wise-forest/90">
                    {status === "success"
                      ? dict.bookingSection.form.successBody
                      : dict.bookingSection.form.errorBody}
                  </p>
                </div>

                {/* Peak-End Next Actions */}
                <div className="space-y-3 rounded-[24px] border border-border-subtle bg-canvas p-5">
                  <p className="font-display text-base font-extrabold text-wise-forest">
                    {ui.nextStepsHeading}
                  </p>
                  <ol className="space-y-3 text-sm text-ink">
                    {ui.nextSteps.map((item) => (
                      <li key={item.n} className="flex items-start gap-3">
                        <span className="tabular-nums flex size-7 shrink-0 items-center justify-center rounded-full bg-wise-forest text-xs font-bold text-wise-bright">
                          {item.n}
                        </span>
                        <div>
                          <p className="font-bold text-wise-forest">{item.title}</p>
                          <p className="text-xs text-muted">{item.desc(currentServiceTitle, town)}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-wise-forest px-4 py-2.5 text-xs font-bold text-wise-bright transition-colors hover:bg-wise-forest-soft sm:text-sm"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    <span>{dict.bookingSection.form.whatsappBtn}</span>
                  </a>
                  <a
                    href={mailtoHref}
                    className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-stone px-4 py-2.5 text-xs font-bold text-wise-forest transition-colors hover:bg-stone-deep sm:text-sm"
                  >
                    <Send className="size-4" aria-hidden="true" />
                    <span>{dict.bookingSection.form.mailtoFallbackBtn}</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-xs font-bold text-muted underline-offset-4 hover:text-wise-forest hover:underline"
                >
                  <RotateCcw className="size-3.5" aria-hidden="true" />
                  <span>{ui.sendAnotherBtn}</span>
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                method="POST"
                action={`https://formsubmit.co/${BUSINESS.email}`}
                aria-labelledby={`${idPrefix}-heading`}
                noValidate
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    name="_honey"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {/* Wizard Top Progress Bar */}
                <div className="space-y-3 border-b border-border-subtle pb-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="tabular-nums inline-flex items-center gap-1.5 rounded-full bg-wise-bright/40 px-3 py-1 text-xs font-bold text-wise-forest">
                      <Clock className="size-3.5 text-wise-leaf" aria-hidden="true" />
                      <span>{ui.stepCounter(step)}</span>
                    </span>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-bold text-muted transition-colors hover:bg-stone hover:text-wise-forest"
                    >
                      <RotateCcw className="size-3.5" aria-hidden="true" />
                      <span>{ui.resetBtn}</span>
                    </button>
                  </div>

                  {/* Connected clickable step pills */}
                  <div className="grid grid-cols-3 gap-2">
                    {ui.wizardSteps.map((s) => {
                      const active = step === s.num;
                      const done = step > s.num;
                      return (
                        <button
                          key={s.num}
                          type="button"
                          onClick={() => setStep(s.num)}
                          aria-current={active ? "step" : undefined}
                          className={cn(
                            "flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-2xl px-2 py-1.5 text-xs font-bold transition-all",
                            active
                              ? "bg-wise-forest text-wise-bright shadow-xs"
                              : done
                                ? "bg-wise-bright/45 text-wise-forest hover:bg-wise-bright/70"
                                : "bg-stone text-muted hover:text-wise-forest"
                          )}
                        >
                          <span className="tabular-nums flex size-5 shrink-0 items-center justify-center rounded-full bg-white/20 text-[10px]">
                            {done ? <Check className="size-3 stroke-[3]" /> : s.num}
                          </span>
                          <span className="truncate">{s.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="h-2 w-full overflow-hidden rounded-full bg-stone">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-wise-leaf to-wise-bright transition-all duration-300 ease-out"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>

                {/* STEP 1: Servicio y zona */}
                {step === 1 && (
                  <div className="space-y-5">
                    <fieldset className="space-y-3 border-0 p-0">
                      <legend className="font-display text-lg font-extrabold text-wise-forest">
                        {dict.bookingSection.form.step1Legend}
                      </legend>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {dict.servicesSection.items.map((srv, idx) => {
                          const checked = selectedService === srv.id;
                          const radioId = `${idPrefix}-srv-${srv.id}`;
                          return (
                            <div
                              key={srv.id}
                              className={cn(
                                "relative",
                                idx === 4 && "sm:col-span-2"
                              )}
                            >
                              <input
                                type="radio"
                                id={radioId}
                                name="servicio"
                                value={srv.title}
                                checked={checked}
                                onChange={() => setSelectedService(srv.id)}
                                className="sr-only peer"
                              />
                              <label
                                htmlFor={radioId}
                                className={cn(
                                  "flex min-h-[52px] cursor-pointer items-center justify-between gap-2 rounded-2xl border px-4 py-2.5 text-xs font-bold transition-all peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-wise-forest sm:text-sm",
                                  checked
                                    ? "border-wise-forest/30 bg-wise-bright text-wise-forest shadow-xs"
                                    : "border-border-subtle bg-canvas text-wise-forest hover:bg-stone/70"
                                )}
                              >
                                <span className="line-clamp-1">{srv.title}</span>
                                <span
                                  aria-hidden="true"
                                  className={cn(
                                    "flex size-5 shrink-0 items-center justify-center rounded-full",
                                    checked
                                      ? "bg-wise-forest text-wise-bright"
                                      : "bg-stone"
                                  )}
                                >
                                  {checked && <Check className="size-3 stroke-[3]" />}
                                </span>
                              </label>
                            </div>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor={`${idPrefix}-town`}>
                        {dict.bookingSection.form.townLabel}
                      </Label>
                      <Select
                        name="poblacion"
                        value={town}
                        onValueChange={(val) => {
                          if (val) setTown(String(val));
                        }}
                        items={COVERAGE_ZONES.map((z) => ({
                          value: z.name,
                          label: z.name,
                        }))}
                      >
                        <SelectTrigger
                          id={`${idPrefix}-town`}
                          className="h-12 bg-canvas text-sm font-medium text-ink"
                        >
                          <SelectValue
                            placeholder={dict.bookingSection.form.townPlaceholder}
                          />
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

                    {showZoneWarning && (
                      <div className="flex flex-col gap-2.5 rounded-2xl border border-wise-moss/25 bg-[#e2ece6] p-4 text-xs leading-relaxed font-semibold text-wise-forest sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-start gap-2.5">
                          <Info
                            className="mt-0.5 size-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{dict.bookingSection.zoneRestrictionAlert}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedService("fin-de-obra");
                            emitOwnetStatus({
                              message: ui.finDeObraAdjustedToast,
                              tone: "ok",
                            });
                          }}
                          className="min-h-[38px] shrink-0 cursor-pointer rounded-full bg-wise-forest px-4 py-1.5 text-xs font-bold text-wise-bright hover:bg-wise-forest-soft"
                        >
                          {ui.changeToFinDeObraBtn}
                        </button>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-wise-forest px-6 py-3 text-sm font-bold text-wise-bright shadow-sm transition-colors hover:bg-wise-forest-soft"
                    >
                      <span>{ui.continueToStep2}</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                )}

                {/* STEP 2: Fecha y detalles de tu casa */}
                {step === 2 && (
                  <div className="space-y-5">
                    <div className="space-y-1">
                      <h3 className="font-display text-lg font-extrabold text-wise-forest">
                        {ui.step2Heading}
                      </h3>
                      <p className="text-xs text-muted">
                        {ui.step2Hint}
                      </p>
                    </div>

                    <div className="grid items-end gap-4 sm:grid-cols-3">
                      <div className="flex flex-col gap-1.5">
                        <Label
                          htmlFor={`${idPrefix}-freq`}
                          className="truncate whitespace-nowrap"
                        >
                          {dict.bookingSection.form.frequencyLabel}
                        </Label>
                        <Select
                          name="frecuencia"
                          value={frequency}
                          onValueChange={(val) => {
                            if (val) setFrequency(String(val));
                          }}
                          items={dict.bookingSection.form.frequencies.map((f) => ({
                            value: f.value,
                            label: f.label,
                          }))}
                        >
                          <SelectTrigger
                            id={`${idPrefix}-freq`}
                            className="h-12 bg-canvas text-sm font-medium text-ink"
                          >
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {dict.bookingSection.form.frequencies.map((f) => (
                              <SelectItem key={f.value} value={f.value}>
                                {f.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <Label
                          htmlFor={`${idPrefix}-size`}
                          className="truncate whitespace-nowrap"
                        >
                          {dict.bookingSection.form.sizeLabel}
                        </Label>
                        <Select
                          name="tamano"
                          value={size}
                          onValueChange={(val) => {
                            if (val) setSize(String(val));
                          }}
                          items={dict.bookingSection.form.sizes.map((s) => ({
                            value: s.value,
                            label: s.label,
                          }))}
                        >
                          <SelectTrigger
                            id={`${idPrefix}-size`}
                            className="h-12 bg-canvas text-sm font-medium text-ink"
                          >
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {dict.bookingSection.form.sizes.map((s) => (
                              <SelectItem key={s.value} value={s.value}>
                                {s.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <Label
                          htmlFor={`${idPrefix}-date`}
                          className="truncate whitespace-nowrap"
                        >
                          {dict.bookingSection.form.dateLabel}
                        </Label>
                        <Input
                          id={`${idPrefix}-date`}
                          name="fecha"
                          type="date"
                          min={todayIso}
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="h-12 bg-canvas text-sm font-medium text-ink"
                        />
                      </div>
                    </div>

                    {/* Quick Household Chips */}
                    <div className="space-y-2">
                      <span className="block text-xs font-bold text-wise-forest">
                        {ui.quickChipsLabel}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {ui.chips.map((chip) => {
                          const active = notesChips.includes(chip);
                          return (
                            <button
                              key={chip}
                              type="button"
                              onClick={() => toggleChip(chip)}
                              aria-pressed={active}
                              className={cn(
                                "inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                                active
                                  ? "bg-wise-forest text-wise-bright shadow-xs"
                                  : "border border-border-subtle bg-canvas text-wise-forest hover:bg-wise-lime/50"
                              )}
                            >
                              {active && (
                                <Check className="size-3 stroke-[3]" aria-hidden="true" />
                              )}
                              <span>{chip}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor={`${idPrefix}-msg`}>
                        {dict.bookingSection.form.messageLabel}
                      </Label>
                      <Textarea
                        id={`${idPrefix}-msg`}
                        name="mensaje"
                        rows={3}
                        placeholder={dict.bookingSection.form.messagePlaceholder}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="bg-canvas p-3.5 text-base"
                      />
                    </div>

                    <div className="flex flex-col-reverse gap-2.5 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2 rounded-2xl bg-stone px-5 py-2.5 text-sm font-bold text-wise-forest transition-colors hover:bg-stone-deep"
                      >
                        <ArrowLeft className="size-4" aria-hidden="true" />
                        <span>{ui.backBtn}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="flex min-h-[50px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-wise-forest px-6 py-2.5 text-sm font-bold text-wise-bright shadow-sm transition-colors hover:bg-wise-forest-soft"
                      >
                        <span>{ui.continueToStep3}</span>
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 3: Tus datos y envío */}
                {step === 3 && (
                  <div className="space-y-5">
                    <div className="space-y-1">
                      <h3 className="font-display text-lg font-extrabold text-wise-forest">
                        {dict.bookingSection.form.step2Legend}
                      </h3>
                      <p className="text-xs text-muted">
                        {ui.step3Hint}
                      </p>
                    </div>

                    {/* Compact review strip before submit */}
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border-subtle bg-stone/65 px-4 py-3 text-xs font-semibold text-wise-forest">
                      <div className="min-w-0 space-y-0.5">
                        <p className="truncate font-bold">{currentServiceTitle}</p>
                        <p className="truncate text-muted">
                          {town} · {frequency}
                          {date ? ` · ${date}` : ""}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="shrink-0 cursor-pointer rounded-full bg-surface px-3 py-1 text-[11px] font-bold text-wise-forest hover:bg-wise-bright"
                      >
                        {ui.changeBtn}
                      </button>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="flex flex-col gap-1.5 sm:col-span-2">
                        <Label htmlFor={`${idPrefix}-name`}>
                          {dict.bookingSection.form.nameLabel}{" "}
                          <span aria-hidden="true" className="text-wise-leaf">
                            *
                          </span>
                        </Label>
                        <Input
                          ref={nameInputRef}
                          id={`${idPrefix}-name`}
                          name="nombre"
                          type="text"
                          required
                          autoComplete="name"
                          enterKeyHint="next"
                          placeholder={dict.bookingSection.form.namePlaceholder}
                          value={name}
                          aria-invalid={Boolean(errors.name) || undefined}
                          aria-describedby={
                            errors.name ? `${idPrefix}-name-err` : undefined
                          }
                          onChange={(e) => {
                            setName(e.target.value);
                            setTouched((t) => ({ ...t, name: true }));
                            if (errors.name)
                              setErrors((err) => ({ ...err, name: "" }));
                          }}
                          onBlur={(e) => handleBlur("name", e.target.value)}
                          className="h-12 bg-canvas text-base"
                        />
                        {errors.name && (
                          <p
                            id={`${idPrefix}-name-err`}
                            className="text-xs font-semibold text-alert"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor={`${idPrefix}-email`}>
                          {dict.bookingSection.form.emailLabel}{" "}
                          <span aria-hidden="true" className="text-wise-leaf">
                            *
                          </span>
                        </Label>
                        <Input
                          ref={emailInputRef}
                          id={`${idPrefix}-email`}
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          autoCorrect="off"
                          autoCapitalize="none"
                          spellCheck={false}
                          enterKeyHint="next"
                          placeholder={dict.bookingSection.form.emailPlaceholder}
                          value={email}
                          aria-invalid={Boolean(errors.email) || undefined}
                          aria-describedby={
                            errors.email ? `${idPrefix}-email-err` : undefined
                          }
                          onChange={(e) => {
                            setEmail(e.target.value);
                            setTouched((t) => ({ ...t, email: true }));
                            if (errors.email)
                              setErrors((err) => ({ ...err, email: "" }));
                          }}
                          onBlur={(e) => handleBlur("email", e.target.value)}
                          className="h-12 bg-canvas text-base"
                        />
                        {errors.email && (
                          <p
                            id={`${idPrefix}-email-err`}
                            className="text-xs font-semibold text-alert"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor={`${idPrefix}-phone`}>
                          {dict.bookingSection.form.phoneLabel}{" "}
                          <span aria-hidden="true" className="text-wise-leaf">
                            *
                          </span>
                        </Label>
                        <Input
                          ref={phoneInputRef}
                          id={`${idPrefix}-phone`}
                          name="telefono"
                          type="tel"
                          inputMode="tel"
                          required
                          autoComplete="tel"
                          enterKeyHint="send"
                          placeholder={dict.bookingSection.form.phonePlaceholder}
                          value={phone}
                          aria-invalid={Boolean(errors.phone) || undefined}
                          aria-describedby={
                            errors.phone ? `${idPrefix}-phone-err` : undefined
                          }
                          onChange={(e) => {
                            setPhone(e.target.value);
                            setTouched((t) => ({ ...t, phone: true }));
                            if (errors.phone)
                              setErrors((err) => ({ ...err, phone: "" }));
                          }}
                          onBlur={(e) => handleBlur("phone", e.target.value)}
                          className="h-12 bg-canvas text-base"
                        />
                        {errors.phone ? (
                          <p
                            id={`${idPrefix}-phone-err`}
                            className="text-xs font-semibold text-alert"
                          >
                            {errors.phone}
                          </p>
                        ) : (
                          formattedPhone && (
                            <p className="tabular-nums text-xs font-semibold text-wise-leaf">
                              {ui.phoneSavedPrefix} {formattedPhone}
                            </p>
                          )
                        )}
                      </div>
                    </div>

                    <div className="space-y-3 pt-1">
                      <div className="flex flex-col-reverse gap-2.5 sm:flex-row">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="inline-flex min-h-[54px] cursor-pointer items-center justify-center gap-2 rounded-2xl bg-stone px-5 py-3 text-sm font-bold text-wise-forest transition-colors hover:bg-stone-deep"
                        >
                          <ArrowLeft className="size-4" aria-hidden="true" />
                          <span>{ui.backBtn}</span>
                        </button>

                        <button
                          type="submit"
                          disabled={status === "submitting"}
                          className="flex min-h-[54px] flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-2xl bg-wise-bright px-6 py-3.5 text-base font-bold text-wise-forest shadow-sm transition-colors hover:bg-wise-bright-hover disabled:cursor-not-allowed disabled:opacity-70"
                        >
                          <Mail className="size-5" aria-hidden="true" />
                          <span>
                            {status === "submitting"
                              ? dict.bookingSection.form.submittingBtn
                              : dict.bookingSection.form.submitBtn}
                          </span>
                        </button>
                      </div>

                      <div className="grid gap-2.5 sm:grid-cols-2">
                        <a
                          href={mailtoHref}
                          className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-stone px-4 py-2 text-xs font-bold text-wise-forest transition-colors hover:bg-stone-deep"
                        >
                          <Send className="size-3.5" aria-hidden="true" />
                          <span>{dict.bookingSection.form.mailtoFallbackBtn}</span>
                        </a>

                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-wise-forest px-4 py-2 text-xs font-bold text-wise-bright transition-colors hover:bg-wise-forest-soft"
                        >
                          <MessageCircle className="size-4" aria-hidden="true" />
                          <span>{dict.bookingSection.form.whatsappBtn}</span>
                        </a>
                      </div>

                      <p className="text-center text-[11px] font-medium text-muted">
                        {dict.bookingSection.form.privacyNote}
                      </p>
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
