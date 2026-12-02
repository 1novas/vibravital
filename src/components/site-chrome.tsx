import { Link } from "@tanstack/react-router";

const nav = "inline-flex min-h-12 items-center rounded-xl px-4 text-base font-bold text-foreground hover:bg-muted";
const active = { className: "bg-accent text-accent-foreground" };
const favicon = `${import.meta.env.BASE_URL}favicon.ico`;

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-4 md:flex-row md:items-center md:justify-between">
        <Link to="/" className="inline-flex items-center gap-3 text-2xl font-bold text-primary">
          <img src={favicon} alt="" width={40} height={40} className="h-10 w-10 rounded-lg" />
          VibraVital
        </Link>
        <nav aria-label="Cambiar de perfil" className="flex flex-wrap gap-3">
          <Link to="/patients" className={nav} activeProps={active}>Pacientes y familias</Link>
          <Link to="/professionals" className={nav} activeProps={active}>Profesionales sanitarios</Link>
          <Link to="/appointment" className="inline-flex min-h-12 items-center rounded-xl bg-primary px-5 font-bold text-primary-foreground hover:bg-primary/90" activeProps={{ className: "ring-3 ring-ring" }}>Pedir cita</Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-5 py-10 text-muted-foreground">
        <p className="flex items-center gap-2 font-bold text-foreground">
          <img src={favicon} alt="" width={28} height={28} className="h-7 w-7 rounded-md" />
          VibraVital · Gimnasio y neurorrehabilitación
        </p>
        <p>Calle Paulina Harriet, 6, 47006 Valladolid · 616 82 80 42 · hola@vibravital.es</p>
      </div>
    </footer>
  );
}
