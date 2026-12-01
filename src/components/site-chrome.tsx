import { Link } from "@tanstack/react-router";

const nav = "inline-flex min-h-12 items-center rounded-xl px-4 text-base font-bold text-foreground hover:bg-muted";
const active = { className: "bg-accent text-accent-foreground" };

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-4 md:flex-row md:items-center md:justify-between">
        <Link to="/" className="text-2xl font-bold text-primary">NeuroActiva</Link>
        <nav aria-label="Cambiar de perfil" className="flex flex-wrap gap-3">
          <Link to="/pacientes" className={nav} activeProps={active}>Pacientes y familias</Link>
          <Link to="/profesionales" className={nav} activeProps={active}>Profesionales sanitarios</Link>
          <Link to="/solicitar" className="inline-flex min-h-12 items-center rounded-xl bg-primary px-5 font-bold text-primary-foreground hover:bg-primary/90" activeProps={{ className: "ring-3 ring-ring" }}>Pedir cita</Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-5 py-10 text-muted-foreground">
        <p className="font-bold text-foreground">NeuroActiva · Gimnasio y neurorrehabilitación</p>
        <p>Calle del Olmo 12, 28010 Madrid · 910 000 000 · hola@neuroactiva.es</p>
      </div>
    </footer>
  );
}
