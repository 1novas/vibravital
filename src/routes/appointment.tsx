import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { btnPrimary, btnSecondary } from "../components/ui-kit";

export const Route = createFileRoute("/appointment")({
  validateSearch: (s: Record<string, unknown>): { profile?: string } =>
    typeof s["profile"] === "string" ? { profile: s["profile"] } : {},
  head: () => ({
    meta: [
      { title: "Solicitar cita · VibraVital" },
      { name: "description", content: "Solicita una valoración inicial, una sesión de seguimiento o una consulta profesional en pocos pasos." },
      { property: "og:title", content: "Solicitar cita · VibraVital" },
      { property: "og:description", content: "Solicita tu cita en pocos pasos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Appointment,
});

const PROFILES = ["Paciente o familiar", "Derivación médica"];
const SESSIONS = ["Valoración inicial", "Sesión de seguimiento", "Consulta profesional"];
const DAYS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
const TIME_SLOTS = ["Mañana (8:00 – 12:00)", "Mediodía (12:00 – 16:00)", "Tarde (16:00 – 20:00)"];

function Option({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button type="button" role="radio" aria-checked={selected} onClick={onClick}
      className={`min-h-16 w-full rounded-2xl border-2 px-6 py-4 text-left text-xl font-bold ${selected ? "border-primary bg-accent text-accent-foreground" : "border-border bg-card hover:border-primary"}`}>
      {selected ? "✓ " : ""}{label}
    </button>
  );
}

function Group({ label, children }: { label: string; children: ReactNode }) {
  return <div role="radiogroup" aria-label={label} className="grid gap-4">{children}</div>;
}

function Field({ id, label, value, onChange, type = "text", required = true }: { id: string; label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-lg font-bold">{label}{required ? "" : " (opcional)"}</label>
      <input id={id} type={type} value={value} onChange={(e) => onChange(e.target.value)} required={required}
        className="min-h-14 w-full rounded-xl border-2 border-input bg-card px-4 text-lg" />
    </div>
  );
}

function Appointment() {
  const { profile: initialProfile } = Route.useSearch();
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState(initialProfile === "referral" ? PROFILES[1]! : "");
  const [session, setSession] = useState("");
  const [day, setDay] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [contact, setContact] = useState({ name: "", phone: "", email: "", center: "", notes: "" });
  const [done, setDone] = useState(false);
  const isProfessional = profile === PROFILES[1];

  const titles = ["¿Quién solicita la cita?", "¿Qué tipo de sesión necesitas?", "¿Qué día y hora prefieres?", "Tus datos de contacto"];
  const canNext = [!!profile, !!session, !!day && !!timeSlot, !!contact.name && !!contact.phone][step];

  if (done) {
    const rows: [string, string][] = [["Perfil", profile], ["Sesión", session], ["Preferencia", `${day}, ${timeSlot}`], [isProfessional ? "Profesional" : "Nombre", contact.name], ["Teléfono", contact.phone]];
    if (contact.email) rows.push(["Correo", contact.email]);
    if (contact.center) rows.push(["Centro", contact.center]);
    return (
      <div className="mx-auto max-w-2xl px-5 py-16">
        <div role="status" className="rounded-3xl border-2 border-primary bg-card p-8 md:p-12">
          <h1 className="text-4xl font-bold">Solicitud recibida</h1>
          <p className="mt-4 text-xl text-muted-foreground">Gracias, {contact.name}. Te llamaremos en un máximo de 48 horas laborables para confirmar la cita.</p>
          <dl className="mt-8 divide-y divide-border text-lg">
            {rows.map(([k, v]) => <div key={k} className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]"><dt className="font-bold">{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <Link to="/" className={`${btnSecondary} mt-10`}>Volver al inicio</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-5 py-16">
      <p className="text-lg font-bold text-primary">Paso {step + 1} de 4</p>
      <div className="mt-3 h-3 rounded-full bg-muted" aria-hidden><div className="h-3 rounded-full bg-primary" style={{ width: `${(step + 1) * 25}%` }} /></div>
      <h1 className="mt-8 text-4xl font-bold leading-tight">{titles[step]}</h1>
      <form className="mt-10" onSubmit={(e) => { e.preventDefault(); if (!canNext) return; if (step < 3) setStep(step + 1); else setDone(true); }}>
        {step === 0 && <Group label="Perfil">{PROFILES.map((x) => <Option key={x} label={x} selected={profile === x} onClick={() => setProfile(x)} />)}</Group>}
        {step === 1 && <Group label="Tipo de sesión">{SESSIONS.map((x) => <Option key={x} label={x} selected={session === x} onClick={() => setSession(x)} />)}</Group>}
        {step === 2 && (
          <div className="grid gap-10">
            <div><p className="mb-4 text-xl font-bold">Día</p><Group label="Día"><div className="grid grid-cols-2 gap-4">{DAYS.map((x) => <Option key={x} label={x} selected={day === x} onClick={() => setDay(x)} />)}</div></Group></div>
            <div><p className="mb-4 text-xl font-bold">Franja horaria</p><Group label="Franja horaria">{TIME_SLOTS.map((x) => <Option key={x} label={x} selected={timeSlot === x} onClick={() => setTimeSlot(x)} />)}</Group></div>
          </div>
        )}
        {step === 3 && (
          <div className="grid gap-6">
            <Field id="name" label={isProfessional ? "Nombre del profesional" : "Nombre y apellidos"} value={contact.name} onChange={(v) => setContact({ ...contact, name: v })} />
            <Field id="phone" type="tel" label="Teléfono" value={contact.phone} onChange={(v) => setContact({ ...contact, phone: v })} />
            <Field id="email" type="email" label="Correo electrónico" required={false} value={contact.email} onChange={(v) => setContact({ ...contact, email: v })} />
            {isProfessional && <Field id="center" label="Centro sanitario" required={false} value={contact.center} onChange={(v) => setContact({ ...contact, center: v })} />}
          </div>
        )}
        <div className="mt-12 flex flex-col-reverse gap-5 sm:flex-row sm:justify-between">
          {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className={btnSecondary}>← Atrás</button> : <span />}
          <button type="submit" disabled={!canNext} className={`${btnPrimary} disabled:opacity-50`}>{step < 3 ? "Continuar →" : "Enviar solicitud"}</button>
        </div>
      </form>
    </div>
  );
}
