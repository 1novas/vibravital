import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { btnPrimary, btnSecondary } from "../components/ui-kit";

export const Route = createFileRoute("/solicitar")({
  validateSearch: (s: Record<string, unknown>): { perfil?: string } =>
    typeof s["perfil"] === "string" ? { perfil: s["perfil"] } : {},
  head: () => ({
    meta: [
      { title: "Solicitar cita · NeuroActiva" },
      { name: "description", content: "Solicita una valoración inicial, una sesión de seguimiento o una consulta profesional en pocos pasos." },
      { property: "og:title", content: "Solicitar cita · NeuroActiva" },
      { property: "og:description", content: "Solicita tu cita en pocos pasos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Solicitar,
});

const PERFILES = ["Paciente o familiar", "Derivación médica"];
const SESIONES = ["Valoración inicial", "Sesión de seguimiento", "Consulta profesional"];
const DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
const FRANJAS = ["Mañana (8:00 – 12:00)", "Mediodía (12:00 – 16:00)", "Tarde (16:00 – 20:00)"];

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

function Solicitar() {
  const { perfil: p } = Route.useSearch();
  const [step, setStep] = useState(0);
  const [perfil, setPerfil] = useState(p === "derivacion" ? PERFILES[1]! : "");
  const [sesion, setSesion] = useState("");
  const [dia, setDia] = useState("");
  const [franja, setFranja] = useState("");
  const [c, setC] = useState({ nombre: "", telefono: "", email: "", centro: "", notas: "" });
  const [done, setDone] = useState(false);
  const medico = perfil === PERFILES[1];

  const titles = ["¿Quién solicita la cita?", "¿Qué tipo de sesión necesitas?", "¿Qué día y hora prefieres?", "Tus datos de contacto"];
  const canNext = [!!perfil, !!sesion, !!dia && !!franja, !!c.nombre && !!c.telefono][step];

  if (done) {
    const rows: [string, string][] = [["Perfil", perfil], ["Sesión", sesion], ["Preferencia", `${dia}, ${franja}`], [medico ? "Profesional" : "Nombre", c.nombre], ["Teléfono", c.telefono]];
    if (c.email) rows.push(["Correo", c.email]);
    if (c.centro) rows.push(["Centro", c.centro]);
    return (
      <div className="mx-auto max-w-2xl px-5 py-16">
        <div role="status" className="rounded-3xl border-2 border-primary bg-card p-8 md:p-12">
          <h1 className="text-4xl font-bold">Solicitud recibida</h1>
          <p className="mt-4 text-xl text-muted-foreground">Gracias, {c.nombre}. Te llamaremos en un máximo de 48 horas laborables para confirmar la cita.</p>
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
        {step === 0 && <Group label="Perfil">{PERFILES.map((x) => <Option key={x} label={x} selected={perfil === x} onClick={() => setPerfil(x)} />)}</Group>}
        {step === 1 && <Group label="Tipo de sesión">{SESIONES.map((x) => <Option key={x} label={x} selected={sesion === x} onClick={() => setSesion(x)} />)}</Group>}
        {step === 2 && (
          <div className="grid gap-10">
            <div><p className="mb-4 text-xl font-bold">Día</p><Group label="Día"><div className="grid grid-cols-2 gap-4">{DIAS.map((x) => <Option key={x} label={x} selected={dia === x} onClick={() => setDia(x)} />)}</div></Group></div>
            <div><p className="mb-4 text-xl font-bold">Franja horaria</p><Group label="Franja horaria">{FRANJAS.map((x) => <Option key={x} label={x} selected={franja === x} onClick={() => setFranja(x)} />)}</Group></div>
          </div>
        )}
        {step === 3 && (
          <div className="grid gap-6">
            <Field id="nombre" label={medico ? "Nombre del profesional" : "Nombre y apellidos"} value={c.nombre} onChange={(v) => setC({ ...c, nombre: v })} />
            <Field id="telefono" type="tel" label="Teléfono" value={c.telefono} onChange={(v) => setC({ ...c, telefono: v })} />
            <Field id="email" type="email" label="Correo electrónico" required={false} value={c.email} onChange={(v) => setC({ ...c, email: v })} />
            {medico && <Field id="centro" label="Centro sanitario" required={false} value={c.centro} onChange={(v) => setC({ ...c, centro: v })} />}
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
