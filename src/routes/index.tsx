import { createFileRoute, Link } from "@tanstack/react-router";
import welcomeImg from "../assets/welcome-center.jpg";
import neuroImg from "../assets/neuro-rehab-session.jpg";
import doctorImg from "../assets/clinical-team-review.jpg";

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

function Choice({ to, title, text, img }: { to: "/pacientes" | "/profesionales"; title: string; text: string; img: string }) {
  return (
    <Link to={to} className="group block overflow-hidden rounded-3xl border-2 border-border bg-card hover:border-primary">
      <img src={img} alt="" width={1280} height={960} loading="lazy" className="aspect-[16/9] w-full object-cover" />
      <span className="block p-8 md:p-10">
        <span className="block text-3xl font-bold text-primary">{title}</span>
        <span className="mt-3 block text-lg text-muted-foreground">{text}</span>
        <span className="mt-6 inline-flex min-h-14 items-center rounded-2xl bg-primary px-6 text-xl font-bold text-primary-foreground group-hover:bg-primary/90">Entrar →</span>
      </span>
    </Link>
  );
}

const trust = [
  ["+15 años", "acompañando a pacientes"],
  ["Equipo sanitario", "fisioterapeutas y especialistas en ejercicio"],
  ["Centro 100% accesible", "sin escalones y con baño adaptado"],
  ["En contacto con tu médico", "informes periódicos de evolución"],
];

function Index() {
  return (
    <>
      <section className="bg-accent">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:py-20 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="text-lg font-bold text-primary">Gimnasio neurológico y oncológico</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight md:text-6xl">Hola. Estamos aquí para acompañarte.</h1>
            <p className="mt-6 max-w-xl text-xl text-accent-foreground">Ejercicio adaptado y cercano para recuperar fuerza, movilidad y confianza. A tu ritmo y con tu familia.</p>
            <a href="#elige" className="mt-10 inline-flex min-h-16 items-center rounded-2xl bg-primary px-8 text-xl font-bold text-primary-foreground hover:bg-primary/90">Empezar ↓</a>
          </div>
          <img src={welcomeImg} alt="Sala luminosa del centro con una fisioterapeuta acompañando a una paciente" width={1600} height={1008} fetchPriority="high" className="aspect-[16/10] w-full rounded-3xl object-cover" />
        </div>
      </section>
      <section aria-label="Por qué confiar en nosotros" className="border-b border-border bg-card">
        <ul className="mx-auto grid max-w-6xl gap-6 px-5 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {trust.map(([t, d]) => (
            <li key={t} className="border-l-4 border-primary pl-4">
              <p className="text-xl font-bold">{t}</p>
              <p className="text-muted-foreground">{d}</p>
            </li>
          ))}
        </ul>
      </section>
      <section id="elige" className="mx-auto max-w-6xl scroll-mt-6 px-5 py-16 md:py-24">
        <h2 className="text-3xl font-bold md:text-4xl">¿Quién eres?</h2>
        <p className="mt-4 text-xl text-muted-foreground">Elige una opción y te mostraremos solo lo que necesitas.</p>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <Choice to="/pacientes" img={neuroImg} title="Soy paciente, familiar o cuidador" text="Información clara sobre la recuperación, cómo trabajamos y cómo empezar." />
          <Choice to="/profesionales" img={doctorImg} title="Soy profesional sanitario" text="Metodología clínica, criterios de derivación y contacto profesional." />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5">
        <blockquote className="rounded-3xl bg-secondary p-10 md:p-14">
          <p className="text-2xl leading-relaxed text-secondary-foreground md:text-3xl">“Después del ictus pensé que no volvería a caminar sola. Aquí me han devuelto la confianza.”</p>
          <footer className="mt-6 text-lg font-bold">Carmen, 67 años · paciente</footer>
        </blockquote>
      </section>
    </>
  );
}
