import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/pacientes/")({
  head: () => ({
    meta: [
      { title: "Pacientes y familias · NeuroActiva" },
      { name: "description", content: "Elige tu caso: paciente neurológico u oncológico, y encuentra la información que necesitas." },
      { property: "og:title", content: "Pacientes y familias · NeuroActiva" },
      { property: "og:description", content: "Información para pacientes neurológicos y oncológicos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PacientesIndex,
});

function Choice({ to, title, text }: { to: "/pacientes/neurologicos" | "/pacientes/oncologicos"; title: string; text: string }) {
  return (
    <Link to={to} className="block rounded-3xl border-2 border-border bg-card p-10 hover:border-primary hover:bg-accent">
      <span className="block text-3xl font-bold text-primary">{title}</span>
      <span className="mt-3 block text-lg text-muted-foreground">{text}</span>
      <span className="mt-6 inline-block text-xl font-bold text-foreground">Entrar →</span>
    </Link>
  );
}

function PacientesIndex() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-16 md:py-24">
      <h1 className="text-4xl font-bold leading-tight md:text-5xl">¿Qué te trae hasta nosotros?</h1>
      <p className="mt-6 max-w-2xl text-xl text-muted-foreground">Elige la opción que mejor te describe a ti o a tu familiar.</p>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <Choice to="/pacientes/neurologicos" title="Paciente neurológico" text="Ictus, Parkinson, esclerosis múltiple, daño cerebral y otras enfermedades neurológicas." />
        <Choice to="/pacientes/oncologicos" title="Paciente oncológico" text="Ejercicio adaptado durante y después del tratamiento del cáncer." />
      </div>
    </div>
  );
}
