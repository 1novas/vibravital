import { createFileRoute, Link } from "@tanstack/react-router";
import { btnPrimary, Card, Section } from "../components/ui-kit";
import heroImg from "../assets/neuro-rehab-session.jpg";

export const Route = createFileRoute("/patients/neurological")({
  head: () => ({
    meta: [
      { title: "Pacientes neurológicos · VibraVital" },
      { name: "description", content: "Ejercicio adaptado para recuperar autonomía tras un ictus, con Parkinson, esclerosis múltiple o daño cerebral." },
      { property: "og:title", content: "Pacientes neurológicos · VibraVital" },
      { property: "og:description", content: "Ejercicio adaptado para recuperar autonomía." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NeurologicalPatients,
});

const steps = [
  ["Nos conocemos", "Una primera visita tranquila para entender tu situación y lo que quieres conseguir."],
  ["Hacemos un plan", "Diseñamos ejercicios a tu medida, a tu ritmo y sin prisas."],
  ["Entrenamos juntos", "Sesiones acompañadas siempre por un profesional."],
  ["Vemos tus avances", "Revisamos cada mes lo que has logrado y lo contamos a tu familia."],
];
const faqs = [
  ["¿Necesito un informe médico?", "No es obligatorio. Si lo tienes, tráelo a la primera visita."],
  ["¿Puede venir un familiar conmigo?", "Sí. Las familias son bienvenidas en todas las sesiones."],
  ["¿El centro es accesible?", "Sí. Todo está en planta baja, sin escalones, con baño adaptado y aparcamiento cercano."],
  ["¿Cuánto dura una sesión?", "Unos 50 minutos, con descansos cuando los necesites."],
];

function NeurologicalPatients() {
  return (
    <>
      <section className="bg-accent">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-2">
          <div>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">Recupera movimiento y confianza, paso a paso.</h1>
          <p className="mt-6 max-w-2xl text-xl text-accent-foreground">Un gimnasio pensado para personas con problemas neurológicos. Te acompañamos a ti y a tu familia.</p>
          <Link to="/appointment" className={`${btnPrimary} mt-10`}>Solicitar valoración inicial</Link>
          </div>
          <img src={heroImg} alt="Fisioterapeuta acompañando a un paciente durante un ejercicio de equilibrio en barras paralelas" width={1280} height={960} fetchPriority="high" className="aspect-[4/3] w-full rounded-3xl object-cover" />
        </div>
      </section>
      <Section title="¿Qué es un gimnasio neurológico?">
        <p className="max-w-3xl text-xl">Es un lugar donde haces ejercicio adaptado a tu cuerpo y a tu diagnóstico. El objetivo es que ganes fuerza, equilibrio y autonomía para tu día a día.</p>
        <p className="mt-8 text-xl font-bold">Ayudamos a personas con:</p>
        <ul className="mt-4 grid gap-4 text-lg sm:grid-cols-2 lg:grid-cols-3">
          {["Ictus", "Parkinson", "Esclerosis múltiple", "Daño cerebral adquirido", "Lesión medular", "Otras enfermedades neurológicas"].map((x) => (
            <li key={x} className="rounded-2xl bg-secondary px-6 py-4 font-bold text-secondary-foreground">{x}</li>
          ))}
        </ul>
      </Section>
      <Section title="Cómo trabajamos">
        <ol className="grid gap-6 md:grid-cols-2">
          {steps.map(([t, d], i) => (
            <li key={t} className="flex gap-5 rounded-3xl border border-border bg-card p-8">
              <span aria-hidden className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">{i + 1}</span>
              <div><h3 className="text-2xl font-bold">{t}</h3><p className="mt-2 text-lg text-muted-foreground">{d}</p></div>
            </li>
          ))}
        </ol>
      </Section>
      <Section title="Te ayudamos con todo lo demás">
        <div className="grid gap-6 md:grid-cols-3">
          <Card title="Transporte adaptado">Te ayudamos a organizar un transporte adaptado para venir al centro y volver a casa.</Card>
          <Card title="Contacto con tu médico">Si nos das permiso, hablamos con tu médico de referencia para coordinar tu recuperación.</Card>
          <Card title="Informes periódicos">Preparamos informes de tu evolución para ti, tu familia y tus médicos.</Card>
        </div>
      </Section>
      <Section title="Dónde y cuándo">
        <div className="grid gap-6 md:grid-cols-2">
          <Card title="Dirección"><p>Calle del Olmo 12, 28010 Madrid</p><p>Metro Alonso Martínez · Parking a 50 m</p><p className="mt-2 font-bold text-foreground">910 000 000</p></Card>
          <Card title="Horario"><p>Lunes a viernes: 8:00 – 20:00</p><p>Sábados: 9:00 – 13:00</p><p>Domingos y festivos: cerrado</p></Card>
        </div>
      </Section>
      <Section title="Preguntas frecuentes">
        <div className="space-y-4">
          {faqs.map(([q, a]) => (
            <details key={q} className="rounded-2xl border border-border bg-card p-6">
              <summary className="min-h-10 cursor-pointer text-xl font-bold">{q}</summary>
              <p className="mt-3 text-lg text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
        <Link to="/appointment" className={`${btnPrimary} mt-12`}>Solicitar valoración inicial</Link>
      </Section>
    </>
  );
}
