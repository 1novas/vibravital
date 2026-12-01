import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NeuroActiva · Bienvenida" },
      { name: "description", content: "Gimnasio neurológico y centro de neurorrehabilitación. Elige si eres paciente, familiar o profesional sanitario." },
      { property: "og:title", content: "NeuroActiva · Bienvenida" },
      { property: "og:description", content: "Gimnasio neurológico y centro de neurorrehabilitación." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Choice({ to, title, text }: { to: "/pacientes" | "/profesionales"; title: string; text: string }) {
  return (
    <Link to={to} className="block rounded-3xl border-2 border-border bg-card p-10 hover:border-primary hover:bg-accent">
      <span className="block text-3xl font-bold text-primary">{title}</span>
      <span className="mt-3 block text-lg text-muted-foreground">{text}</span>
      <span className="mt-6 inline-block text-xl font-bold text-foreground">Entrar →</span>
    </Link>
  );
}

function Index() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-16 md:py-24">
      <h1 className="text-4xl font-bold leading-tight md:text-5xl">Hola. Estamos aquí para acompañarte.</h1>
      <p className="mt-6 max-w-2xl text-xl text-muted-foreground">Para mostrarte solo lo que necesitas, dinos quién eres.</p>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <Choice to="/pacientes" title="Soy paciente, familiar o cuidador" text="Información clara sobre la recuperación, cómo trabajamos y cómo empezar." />
        <Choice to="/profesionales" title="Soy profesional sanitario" text="Metodología clínica, criterios de derivación y contacto profesional." />
      </div>
    </div>
  );
}
