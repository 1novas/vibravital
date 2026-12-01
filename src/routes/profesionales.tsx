import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, Bus, CheckCircle2, ClipboardList, FileText, Stethoscope, Target, Users, XCircle } from "lucide-react";
import type { ReactNode } from "react";
import { btnPrimary, btnSecondary, Section } from "../components/ui-kit";
import heroImg from "../assets/clinical-team-review.jpg";

export const Route = createFileRoute("/profesionales")({
  head: () => ({
    meta: [
      { title: "Profesionales sanitarios · NeuroActiva" },
      { name: "description", content: "Metodología clínica, criterios de derivación y contacto interdisciplinar para profesionales sanitarios." },
      { property: "og:title", content: "Profesionales sanitarios · NeuroActiva" },
      { property: "og:description", content: "Derivación de pacientes y metodología clínica." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Profesionales,
});

function Feature({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="rounded-3xl border border-border bg-card p-8">
      <span aria-hidden className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-accent text-primary">{icon}</span>
      <h3 className="mb-3 text-2xl font-bold">{title}</h3>
      <p className="text-lg text-muted-foreground">{children}</p>
    </div>
  );
}

const stats = [
  ["Escalas validadas", "Berg, TUG, 10MWT, 6MWT"],
  ["Reevaluación", "cada 8–12 semanas"],
  ["Informe al derivante", "tras cada reevaluación"],
  ["Respuesta a derivaciones", "en menos de 48 h"],
];
const steps = [
  ["Derivación", "Envíe el formulario o contacte con el equipo clínico."],
  ["Valoración inicial", "Evaluación funcional estandarizada y objetivos SMART."],
  ["Programa", "Ejercicio terapéutico individual o en grupo reducido."],
  ["Seguimiento", "Informes periódicos y coordinación con su equipo."],
];

function Profesionales() {
  return (
    <>
      <section className="bg-secondary">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:py-20 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 font-bold text-primary"><Stethoscope aria-hidden className="size-5" />Para profesionales sanitarios</p>
            <h1 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">Ejercicio terapéutico basado en la evidencia, en coordinación con usted.</h1>
            <p className="mt-6 max-w-xl text-xl text-secondary-foreground">Continuidad asistencial para pacientes neurológicos y oncológicos tras la fase hospitalaria, con objetivos funcionales medibles.</p>
            <div className="mt-10 flex flex-col gap-5 sm:flex-row">
              <Link to="/solicitar" search={{ perfil: "derivacion" }} className={btnPrimary}>Derivar un paciente</Link>
              <a href="mailto:clinica@neuroactiva.es" className={btnSecondary}>Contacto clínico</a>
            </div>
          </div>
          <img src={heroImg} alt="Neuróloga y fisioterapeuta revisando juntas el informe de un paciente" width={1280} height={960} fetchPriority="high" className="aspect-[4/3] w-full rounded-3xl object-cover" />
        </div>
      </section>

      <section aria-label="Datos clave" className="border-b border-border bg-card">
        <ul className="mx-auto grid max-w-6xl gap-6 px-5 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([t, d]) => (
            <li key={t} className="border-l-4 border-primary pl-4"><p className="text-xl font-bold">{t}</p><p className="text-muted-foreground">{d}</p></li>
          ))}
        </ul>
      </section>

      <Section title="Metodología clínica">
        <div className="grid gap-6 md:grid-cols-3">
          <Feature icon={<Activity className="size-7" />} title="Valoración estandarizada">Escalas validadas (MDS-UPDRS III, EDSS funcional, Berg, TUG) al inicio y en cada reevaluación.</Feature>
          <Feature icon={<Target className="size-7" />} title="Objetivos funcionales">Metas SMART ligadas a actividades de la vida diaria y participación (CIF), consensuadas con paciente y familia.</Feature>
          <Feature icon={<Users className="size-7" />} title="Trabajo interdisciplinar">Coordinación con neurología, oncología, fisioterapia, terapia ocupacional y logopedia.</Feature>
        </div>
      </Section>

      <Section title="Cómo funciona la derivación">
        <ol className="grid gap-6 md:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t} className="rounded-3xl bg-accent p-7">
              <span aria-hidden className="flex size-12 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground">{i + 1}</span>
              <h3 className="mt-4 text-xl font-bold text-accent-foreground">{t}</h3>
              <p className="mt-2 text-accent-foreground">{d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Comunicación con el médico de referencia">
        <div className="grid gap-6 md:grid-cols-3">
          <Feature icon={<FileText className="size-7" />} title="Informes periódicos">Informe de evolución con resultados de escalas y objetivos tras cada reevaluación.</Feature>
          <Feature icon={<ClipboardList className="size-7" />} title="Reportes de incidencias">Le avisamos ante cualquier cambio clínico relevante detectado en sesión.</Feature>
          <Feature icon={<Bus className="size-7" />} title="Transporte adaptado">Ayudamos a la familia a gestionar el transporte adaptado hasta el centro.</Feature>
        </div>
      </Section>

      <Section title="Criterios de derivación">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border-2 border-primary bg-card p-8">
            <h3 className="mb-5 text-2xl font-bold">Perfil indicado</h3>
            <ul className="space-y-3 text-lg">
              {["ACV en fase subaguda o crónica", "Enfermedad de Parkinson (Hoehn & Yahr I–IV)", "Esclerosis múltiple (EDSS ≤ 7)", "DCA, TCE y lesión medular incompleta", "Pacientes oncológicos durante o tras el tratamiento", "Estabilidad clínica y hemodinámica"].map((x) => (
                <li key={x} className="flex gap-3"><CheckCircle2 aria-hidden className="mt-1 size-6 shrink-0 text-primary" />{x}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border-2 border-border bg-card p-8">
            <h3 className="mb-5 text-2xl font-bold">Precauciones / exclusión</h3>
            <ul className="space-y-3 text-lg">
              {["Inestabilidad cardiovascular no controlada", "Fase aguda o brote activo reciente", "Deterioro cognitivo severo sin acompañante", "Contraindicación médica al ejercicio"].map((x) => (
                <li key={x} className="flex gap-3"><XCircle aria-hidden className="mt-1 size-6 shrink-0 text-destructive" />{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <section className="mx-auto max-w-6xl px-5 pt-20">
        <div className="rounded-[2rem] bg-primary p-10 text-primary-foreground md:p-14">
          <h2 className="text-3xl font-bold md:text-4xl">¿Tiene un paciente que podría beneficiarse?</h2>
          <p className="mt-4 max-w-2xl text-xl">Respondemos a todas las derivaciones en menos de 48 horas laborables.</p>
          <Link to="/solicitar" search={{ perfil: "derivacion" }} className="mt-8 inline-flex min-h-16 items-center rounded-2xl bg-card px-8 text-xl font-bold text-primary hover:bg-accent">Iniciar derivación →</Link>
        </div>
      </section>
    </>
  );
}
