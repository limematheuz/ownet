import { useEffect, useId, useRef, useState } from "react";
import {
  Check,
  CheckCircle2,
  Clock,
  Info,
  Mail,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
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
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";

interface PrefillPayload {
  serviceId?: ServiceId;
  serviceTitle?: string;
  town?: string;
  frequencyLabel?: string;
  hours?: number;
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
  const idPrefix = useId();
  const formRef = useRef<HTMLFormElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const phoneInputRef = useRef<HTMLInputElement | null>(null);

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
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "fallback">(
    "idle"
  );

  useEffect(() => {
    const onPrefill = (event: Event) => {
      const custom = event as CustomEvent<PrefillPayload>;
      const data = custom.detail;
      if (!data) return;
      if (data.serviceId) setSelectedService(data.serviceId);
      if (data.town) setTown(data.town);
      if (data.hours) {
        setMessage((prev) =>
          prev
            ? prev
            : `${data.frequencyLabel ? `${data.frequencyLabel} · ` : ""}~${data.hours}h`
        );
      }
    };

    window.addEventListener("ownet:prefill-booking", onPrefill);
    return () => window.removeEventListener("ownet:prefill-booking", onPrefill);
  }, []);

  const showZoneWarning =
    isZoneFinDeObraOnly(town) && selectedService !== "fin-de-obra";

  const currentServiceTitle =
    dict.servicesSection.items.find((s) => s.id === selectedService)?.title ??
    selectedService;

  const validateField = (field: "name" | "email" | "phone", val: string): string => {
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

  const buildSummaryBody = () =>
    [
      `Servicio: ${currentServiceTitle}`,
      `Nombre: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Teléfono: ${phone.trim()}`,
      `Población / Zona: ${town.trim() || "L'Escala"}`,
      `Frecuencia: ${frequency}`,
      `Tamaño: ${size}`,
      date ? `Fecha preferida: ${date}` : "",
      message.trim() ? `Detalles: ${message.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

  const mailtoHref = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
    `Solicitud Ownet — ${currentServiceTitle} (${town || "L'Escala"})`
  )}&body=${encodeURIComponent(buildSummaryBody())}`;

  const whatsappHref = `${BUSINESS.whatsappHref}?text=${encodeURIComponent(
    `Hola Ownet, me gustaría pedir una visita / presupuesto:\n\n${buildSummaryBody()}`
  )}`;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot) return;

    const nameErr = validateField("name", name);
    const emailErr = validateField("email", email);
    const phoneErr = validateField("phone", phone);

    setErrors({ name: nameErr, email: emailErr, phone: phoneErr });
    setTouched({ name: true, email: true, phone: true });

    if (nameErr) {
      nameInputRef.current?.focus();
      return;
    }
    if (emailErr) {
      emailInputRef.current?.focus();
      return;
    }
    if (phoneErr) {
      phoneInputRef.current?.focus();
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
          telefono: phone.trim(),
          poblacion: town.trim() || "L'Escala",
          fecha_preferida: date || "Flexible",
          frecuencia: frequency,
          tamano_espacio: size,
          mensaje: message.trim() || "Sin notas adicionales",
        }),
      });

      if (response.ok) {
        setStatus("success");
      } else {
        setStatus("fallback");
      }
    } catch {
      setStatus("fallback");
    }
  };

  return (
    <section
      id="reservar"
      className="border-t border-wise-forest/10 bg-[#E8EFE1] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-wise-bright px-3 py-1 font-mono text-xs font-bold text-wise-forest">
                <Sparkles className="size-3.5" aria-hidden="true" />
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
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-wise-bright text-wise-forest">
                    <Mail className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-muted">
                      {dict.bookingSection.directEmailLabel}
                    </p>
                    <p className="truncate font-mono text-sm font-bold text-wise-forest">
                      {BUSINESS.email}
                    </p>
                  </div>
                </div>
                <Send className="size-4 shrink-0 text-wise-leaf" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS.phoneHref}
                className="ownet-card flex items-center justify-between gap-3 rounded-2xl bg-surface p-4 transition-transform hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#DCECD2] text-wise-forest">
                    <Phone className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-muted">
                      {dict.bookingSection.directPhoneLabel}
                    </p>
                    <p className="font-mono text-sm font-bold text-wise-forest">
                      {BUSINESS.phoneDisplay}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-stone px-2.5 py-1 font-mono text-[11px] font-semibold text-wise-forest">
                  <Clock className="size-3" aria-hidden="true" />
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
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#E1ECC4] text-wise-forest">
                    <InstagramIcon className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-muted">
                      {dict.social.instagramLabel}
                    </p>
                    <p className="truncate font-mono text-sm font-bold text-wise-forest">
                      {BUSINESS.instagramHandle}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-wise-lime/60 px-2.5 py-1 font-mono text-[11px] font-bold text-wise-forest">
                  Instagram
                </span>
              </a>
            </div>

            <div className="rounded-[24px] bg-wise-forest p-6 text-white shadow-lg">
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

          <div className="ownet-card rounded-[28px] bg-surface p-5 sm:p-8 lg:col-span-7">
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

              <fieldset className="space-y-3 border-0 p-0">
                <legend className="font-display text-base font-extrabold text-wise-forest">
                  {dict.bookingSection.form.step1Legend}
                </legend>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {dict.servicesSection.items.map((srv, idx) => {
                    const checked = selectedService === srv.id;
                    const radioId = `${idPrefix}-srv-${srv.id}`;
                    return (
                      <div
                        key={srv.id}
                        className={cn("relative", idx === 4 && "sm:col-span-2")}
                      >
                        <input
                          type="radio"
                          id={radioId}
                          name="servicio"
                          value={srv.title}
                          checked={checked}
                          onChange={() => setSelectedService(srv.id)}
                          className="visually-hidden peer"
                        />
                        <label
                          htmlFor={radioId}
                          className={cn(
                            "flex min-h-[48px] cursor-pointer items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-xs font-bold transition-all peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-wise-forest sm:text-sm",
                            checked
                              ? "border-wise-forest/25 bg-wise-bright text-wise-forest shadow-xs"
                              : "border-wise-forest/10 bg-stone/60 text-wise-forest hover:bg-stone"
                          )}
                        >
                          <span className="line-clamp-1">{srv.title}</span>
                          <span
                            aria-hidden="true"
                            className={cn(
                              "flex size-5 shrink-0 items-center justify-center rounded-full",
                              checked
                                ? "bg-wise-forest text-wise-bright"
                                : "bg-surface"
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

              {showZoneWarning && (
                <div className="flex items-start gap-2.5 rounded-2xl border border-wise-moss/25 bg-[#E2ECE6] p-3.5 text-xs leading-relaxed font-semibold text-wise-forest">
                  <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <span>{dict.bookingSection.zoneRestrictionAlert}</span>
                </div>
              )}

              <fieldset className="space-y-4 border-t border-stone pt-5 p-0">
                <legend className="font-display text-base font-extrabold text-wise-forest">
                  {dict.bookingSection.form.step2Legend}
                </legend>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor={`${idPrefix}-name`}>
                      {dict.bookingSection.form.nameLabel}{" "}
                      <span aria-hidden="true" className="text-wise-moss">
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
                        if (errors.name) setErrors((err) => ({ ...err, name: "" }));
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
                      <span aria-hidden="true" className="text-wise-moss">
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
                      <span aria-hidden="true" className="text-wise-moss">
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
                      enterKeyHint="next"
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
                    {errors.phone && (
                      <p
                        id={`${idPrefix}-phone-err`}
                        className="text-xs font-semibold text-alert"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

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
                        <SelectValue placeholder={dict.bookingSection.form.townPlaceholder} />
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

                  <div className="grid items-end gap-4 sm:col-span-2 sm:grid-cols-3">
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
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="h-12 bg-canvas text-sm font-medium text-ink"
                      />
                    </div>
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
              </fieldset>

              <div role="status" aria-live="polite">
                {status === "success" && (
                  <div className="rounded-2xl bg-wise-bright/40 p-4 text-wise-forest">
                    <p className="font-display text-base font-bold">
                      ✓ {dict.bookingSection.form.successTitle}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed font-medium">
                      {dict.bookingSection.form.successBody}
                    </p>
                  </div>
                )}

                {status === "fallback" && (
                  <div className="rounded-2xl border border-wise-moss/25 bg-[#E2ECE6] p-4 text-wise-forest">
                    <p className="font-display text-base font-bold">
                      {dict.bookingSection.form.errorTitle}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed font-medium">
                      {dict.bookingSection.form.errorBody}
                    </p>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl bg-wise-bright px-6 py-3.5 text-base font-bold text-wise-forest shadow-sm transition-colors hover:bg-wise-bright-hover disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <Mail className="size-5" aria-hidden="true" />
                  <span>
                    {status === "submitting"
                      ? dict.bookingSection.form.submittingBtn
                      : dict.bookingSection.form.submitBtn}
                  </span>
                </button>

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
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
